'use client';

import { useFlashcardStore } from '../store/useFlashcardStore';
import { Flashcard } from '../types';

export const useUniversalAI = () => {
  const { settings } = useFlashcardStore();

  const callAI = async (action: 'chat' | 'image', payload: any) => {
    if (!settings) return null;

    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        provider: settings.provider,
        apiKey: settings.apiKey,
        baseUrl: settings.baseUrl,
        model: settings.model,
        action,
        payload,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'AI request failed');
    }

    return response.json();
  };

  const generateFlashcards = async (
    sourceText: string,
    topic: string,
    onCardGenerated: (card: Flashcard) => void
  ) => {
    const prompt = `
      You are a medical education expert. Generate high-quality first-principles flashcards based on the following text:
      
      "${sourceText.substring(0, 8000)}" 

      For every significant concept, drug, or physiological process, create a flashcard.
      
      CRITICAL: You must output ONLY a valid JSON object with a "cards" key containing an array of objects. 
      Each object MUST have these keys: "term", "etymology", "mechanism", "clinicalAnchor", "visualPrompt".
      
      Visual prompt guidelines: Describe a vivid, memorable visual metaphor for the mechanism.
    `;

    try {
      const data = await callAI('chat', {
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
      });

      const content = data.choices[0]?.message?.content;
      if (!content) return;

      // Clean content if it contains markdown code blocks
      const cleanContent = content.includes('```json') 
        ? content.split('```json')[1].split('```')[0].trim()
        : content.includes('```')
          ? content.split('```')[1].split('```')[0].trim()
          : content.trim();

      const parsed = JSON.parse(cleanContent);
      const cards = parsed.cards || [];
      
      if (Array.isArray(cards)) {
        for (const cardData of cards) {
          const card: Flashcard = {
            id: crypto.randomUUID(),
            ...cardData,
            status: 'unseen',
            nextReviewAt: Date.now(),
            reviewCount: 0,
          };
          onCardGenerated(card);
        }
      }
    } catch (e) {
      console.error('Failed to generate cards with universal engine', e);
    }
  };

  const generateImage = async (prompt: string): Promise<string> => {
    if (settings?.provider !== 'openai') return '';

    try {
      const data = await callAI('image', { prompt });
      return data.data[0]?.url || '';
    } catch (e) {
      console.error('Image generation failed', e);
      return '';
    }
  };

  return { generateFlashcards, generateImage };
};
