'use client';

import React, { useState, useRef } from 'react';
import { Upload, X, Loader2, Sparkles } from 'lucide-react';
import { useFlashcardStore } from '../store/useFlashcardStore';
import { extractTextFromPDF } from '../utils/pdfProcessor';
import { useUniversalAI } from '../hooks/useUniversalAI';
import { Flashcard, Deck } from '../types';

export const InputForm = ({ onCancel }: { onCancel: () => void }) => {
  const [topic, setTopic] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { isGenerating, generationStatus, setGenerating, addDeck, settings } = useFlashcardStore();
  const { generateFlashcards, generateImage } = useUniversalAI();

  const handleGenerate = async () => {
    if ((!topic && !file) || (!settings?.apiKey && settings?.provider !== 'ollama')) return;

    setGenerating(true, 'Initializing...');
    let textToProcess = topic;
    const cards: Flashcard[] = [];

    try {
      if (file) {
        setGenerating(true, 'Extracting text from PDF...');
        textToProcess = await extractTextFromPDF(file, (p) => 
          setGenerating(true, `Reading PDF... ${p}%`)
        );
      }

      setGenerating(true, 'Generating first-principles cards...');
      await generateFlashcards(textToProcess, topic, (card) => {
        cards.push(card);
        setGenerating(true, `Found concept: ${card.term}...`);
      });

      setGenerating(true, `Generating visual hooks for ${cards.length} cards...`);
      await Promise.all(
        cards.map(async (card, i) => {
          const imageUrl = await generateImage(card.visualPrompt);
          card.visualUrl = imageUrl;
        })
      );

      const newDeck: Deck = {
        id: crypto.randomUUID(),
        title: topic || file?.name?.replace('.pdf', '') || 'Untitled Deck',
        createdAt: Date.now(),
        cards: cards,
      };

      await addDeck(newDeck);
      setGenerating(false);
      onCancel(); // Return to dashboard
    } catch (error: any) {
      console.error(error);
      setGenerating(false, `Error: ${error.message}`);
    }
  };

  return (
    <div className="mx-auto max-w-2xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Create New Deck</h2>
        <button onClick={onCancel} className="text-gray-500 hover:text-gray-700">
          <X size={24} />
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium">Topic Name</label>
          <input
            type="text"
            placeholder="e.g. Antibiotics, Cardiovascular Physiology..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={isGenerating}
            className="w-full rounded-xl border border-gray-300 bg-transparent p-4 outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-800"
          />
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-gray-200 dark:border-zinc-800"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-gray-500 dark:bg-black">OR</span>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Upload PDF (Book Chapter)</label>
          <div
            onClick={() => !isGenerating && fileInputRef.current?.click()}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 transition-colors ${
              file ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10' : 'border-gray-300 hover:bg-gray-50 dark:border-zinc-800 dark:hover:bg-zinc-900'
            }`}
          >
            <Upload className={`mb-2 ${file ? 'text-blue-500' : 'text-gray-400'}`} size={32} />
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {file ? file.name : 'Click to upload or drag and drop'}
            </p>
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="hidden"
              accept=".pdf"
            />
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating || (!topic && !file)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 font-bold text-white transition-all hover:bg-blue-700 disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <Loader2 className="animate-spin" />
              {generationStatus}
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Flashcards
            </>
          )}
        </button>
        
        {!settings?.apiKey && settings?.provider !== 'ollama' && (
          <p className="text-center text-sm text-red-500">
            Please add your API Key in Settings first.
          </p>
        )}
      </div>
    </div>
  );
};
