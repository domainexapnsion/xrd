'use client';

import React from 'react';
import { useFlashcardStore } from '../store/useFlashcardStore';
import { Plus, Trash2, Play, Download } from 'lucide-react';
import { Deck } from '../types';
import { exportToCSV } from '../utils/export';

export const Dashboard = ({ onStartNew, onStudy, onViva }: { onStartNew: () => void; onStudy: (deck: Deck) => void; onViva: (deck: Deck) => void }) => {
  const { decks, removeDeck } = useFlashcardStore();

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold font-black tracking-tight uppercase">Your Decks</h1>
        <button
          onClick={onStartNew}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 font-black text-xs text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20"
        >
          <Plus size={16} />
          CREATE DECK
        </button>
      </div>

      {decks.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-zinc-200 py-24 dark:border-zinc-800">
          <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs">No Decks Found</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {decks.map((deck) => (
            <div
              key={deck.id}
              className="group relative flex flex-col rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <h3 className="mb-1 text-xl font-black tracking-tight">{deck.title}</h3>
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{deck.cards.length} Mechanisms</p>
              
              <div className="mt-8 space-y-2">
                <button 
                  onClick={() => onStudy(deck)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 py-3 text-xs font-black uppercase text-white hover:bg-black dark:bg-blue-600 dark:hover:bg-blue-700 shadow-md"
                >
                  <Play size={14} fill="currentColor" />
                  Study Cards
                </button>
                <button 
                  onClick={() => onViva(deck)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 py-3 text-xs font-black uppercase hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800"
                >
                  <Award size={14} />
                  Grill Me (Viva)
                </button>
                
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => exportToCSV(deck)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-zinc-50 p-2 text-[10px] font-bold uppercase text-zinc-500 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-400"
                  >
                    <Download size={12} />
                    CSV
                  </button>
                  <button
                    onClick={() => removeDeck(deck.id)}
                    className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
