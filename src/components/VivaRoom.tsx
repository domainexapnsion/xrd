'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useUniversalAI } from '../hooks/useUniversalAI';
import { Deck, Flashcard } from '../types';
import { Send, X, Bot, User, Loader2, Award } from 'lucide-react';
import { useFlashcardStore } from '../store/useFlashcardStore';

export const VivaRoom = ({ deck, onExit }: { deck: Deck; onExit: () => void }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [input, setTopicInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const { settings } = useFlashcardStore();
  const { generateFlashcards } = useUniversalAI(); // We'll reuse the logic or create a chat one
  const scrollRef = useRef<HTMLDivElement>(null);

  // Professor Personality
  const SYSTEM_PROMPT = `
    You are Professor Flash, a tough but fair medical examiner. 
    Your goal is to test the student's deep understanding of the deck: "${deck.title}".
    
    Rules:
    1. Ask one targeted question at a time about a specific concept's mechanism.
    2. Do NOT just ask for definitions. Ask "How" or "Why".
    3. If the student is wrong, explain the FIRST PRINCIPLE they missed before moving on.
    4. Be encouraging but rigorous. Use medical terminology correctly.
    
    Context (The Deck):
    ${deck.cards.map(c => `- ${c.term}: ${c.mechanism}`).join('\n')}
  `;

  useEffect(() => {
    if (messages.length === 0) {
      initialQuestion();
    }
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const initialQuestion = async () => {
    setIsThinking(true);
    // Simple start
    setMessages([{ 
      role: 'assistant', 
      content: `Welcome to the Viva for ${deck.title}. I'm Professor Flash. Let's see if you actually understand these mechanisms or if you're just memorizing cards. Ready?` 
    }]);
    setIsThinking(false);
  };

  const handleSend = async () => {
    if (!input.trim() || !settings) return;

    const userMessage = input;
    setTopicInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsThinking(true);

    try {
      // Direct API call for chat (Simplified for Viva)
      const response = await fetch(`${settings.baseUrl || 'https://api.openai.com/v1'}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${settings.apiKey}`,
        },
        body: JSON.stringify({
          model: settings.model,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages,
            { role: 'user', content: userMessage }
          ],
        }),
      });

      const data = await response.json();
      const reply = data.choices[0].message.content;
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I've lost my train of thought. Let's try that again." }]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white dark:bg-black">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-100 p-4 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30">
            <Award size={20} />
          </div>
          <div>
            <h2 className="text-sm font-black uppercase tracking-tighter">Viva Simulator</h2>
            <p className="text-xs text-zinc-500">Examining: {deck.title}</p>
          </div>
        </div>
        <button onClick={onExit} className="rounded-full p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
          <X size={20} />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[80%] gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${m.role === 'user' ? 'bg-zinc-200 dark:bg-zinc-800' : 'bg-blue-600 text-white'}`}>
                {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === 'user' ? 'bg-zinc-100 dark:bg-zinc-900' : 'bg-blue-50 text-blue-900 dark:bg-blue-900/20 dark:text-blue-100'}`}>
                {m.content}
              </div>
            </div>
          </div>
        ))}
        {isThinking && (
          <div className="flex justify-start">
            <div className="flex gap-3">
              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Bot size={16} />
              </div>
              <div className="flex items-center rounded-2xl bg-blue-50 px-4 py-3 dark:bg-blue-900/20">
                <Loader2 className="animate-spin text-blue-600" size={16} />
              </div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-zinc-100 p-4 dark:border-zinc-800">
        <div className="mx-auto flex max-w-3xl gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setTopicInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Explain the mechanism..."
            className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm outline-none focus:ring-2 focus:ring-blue-600 dark:border-zinc-800 dark:bg-zinc-900"
          />
          <button
            onClick={handleSend}
            disabled={isThinking || !input.trim()}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700 disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
