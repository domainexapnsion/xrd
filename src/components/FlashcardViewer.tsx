'use client';

import React, { useState } from 'react';
import { Flashcard } from '../types';
import { ChevronRight, ChevronLeft, RefreshCcw } from 'lucide-react';
import Image from 'next/image';

export const FlashcardViewer = ({ cards }: { cards: Flashcard[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = cards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
    }, 150);
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10">
      <div className="relative h-[500px] w-full max-w-md perspective-1000">
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className={`relative h-full w-full cursor-pointer transition-transform duration-500 preserve-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front */}
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-gray-200 bg-white p-8 shadow-xl backface-hidden dark:border-zinc-800 dark:bg-zinc-900">
            <span className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-600">Front</span>
            <h2 className="text-center text-3xl font-black">{currentCard.term}</h2>
            {currentCard.visualUrl && (
              <div className="mt-8 overflow-hidden rounded-xl bg-gray-100">
                <Image src={currentCard.visualUrl} alt={currentCard.term} width={300} height={300} className="object-cover" />
              </div>
            )}
            <p className="mt-6 text-sm text-gray-400">Click to flip</p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 flex flex-col rounded-3xl border border-gray-200 bg-white p-8 shadow-xl rotate-y-180 backface-hidden dark:border-zinc-800 dark:bg-zinc-900 overflow-y-auto">
            <span className="mb-4 text-xs font-bold uppercase tracking-widest text-blue-600">The "Why"</span>
            
            <div className="space-y-6">
              <section>
                <h4 className="flex items-center gap-2 font-bold text-zinc-500 uppercase text-[10px] tracking-wider">📖 Etymology</h4>
                <p className="text-lg leading-relaxed">{currentCard.etymology}</p>
              </section>

              <section>
                <h4 className="flex items-center gap-2 font-bold text-zinc-500 uppercase text-[10px] tracking-wider">⚙️ Mechanism</h4>
                <p className="text-lg leading-relaxed">{currentCard.mechanism}</p>
              </section>

              <section className="rounded-xl bg-blue-50 p-4 dark:bg-blue-900/10">
                <h4 className="flex items-center gap-2 font-bold text-blue-600 uppercase text-[10px] tracking-wider">⚡ Clinical Anchor</h4>
                <p className="text-lg font-medium text-blue-900 dark:text-blue-100">{currentCard.clinicalAnchor}</p>
              </section>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button onClick={handlePrev} className="rounded-full border border-gray-200 bg-white p-3 hover:bg-gray-50 dark:border-zinc-800 dark:bg-zinc-900">
          <ChevronLeft size={24} />
        </button>
        <span className="text-sm font-medium text-gray-500">
          {currentIndex + 1} of {cards.length}
        </span>
        <button onClick={handleNext} className="rounded-full border border-gray-200 bg-white p-3 hover:bg-gray-50 dark:border-zinc-800 dark:bg-zinc-900">
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};
