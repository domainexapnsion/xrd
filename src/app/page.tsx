'use client';

import React, { useEffect, useState } from 'react';
import { useFlashcardStore } from '../store/useFlashcardStore';
import { Dashboard } from '../components/Dashboard';
import { InputForm } from '../components/InputForm';
import { SettingsModal } from '../components/SettingsModal';
import { FlashcardViewer } from '../components/FlashcardViewer';
import { VivaRoom } from '../components/VivaRoom';
import { Settings as SettingsIcon, ChevronLeft, LayoutDashboard, Sparkles } from 'lucide-react';
import { Deck } from '../types';

export default function Home() {
  const { loadInitialData, settings, decks } = useFlashcardStore();
  const [view, setView] = useState<'dashboard' | 'create' | 'study' | 'viva'>('dashboard');
  const [selectedDeck, setSelectedDeck] = useState<Deck | null>(null);
  const [isSettingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const hasConfig = settings?.apiKey || settings?.provider === 'ollama';

  const handleStudy = (deck: Deck) => {
    setSelectedDeck(deck);
    setView('study');
  };

  const handleViva = (deck: Deck) => {
    setSelectedDeck(deck);
    setView('viva');
  };

  return (
    <main className="min-h-screen bg-[#fafafa] text-zinc-900 dark:bg-black dark:text-zinc-100 selection:bg-blue-100 selection:text-blue-900">
      {view !== 'viva' && (
        <nav className="border-b border-zinc-200 bg-white/70 backdrop-blur-xl dark:border-zinc-800 dark:bg-black/70 sticky top-0 z-40">
          <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setView('dashboard')}>
                <div className="h-9 w-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                  <Sparkles size={20} fill="currentColor" />
                </div>
                <span className="text-xl font-black tracking-tight uppercase italic text-blue-600">ButWhyGuy</span>
              </div>
              
              <div className="hidden sm:flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <button 
                  onClick={() => setView('dashboard')}
                  className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${view === 'dashboard' ? 'bg-white dark:bg-zinc-800 shadow-sm text-blue-600' : 'text-zinc-500 hover:text-zinc-900'}`}
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </button>
                <button 
                  onClick={() => setView('create')}
                  className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${view === 'create' ? 'bg-white dark:bg-zinc-800 shadow-sm text-blue-600' : 'text-zinc-500 hover:text-zinc-900'}`}
                >
                  <Sparkles size={16} />
                  New Deck
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSettingsOpen(true)}
                className="group flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-bold hover:border-blue-500 transition-all shadow-sm"
              >
                <SettingsIcon size={18} className="group-hover:rotate-90 transition-transform duration-500" />
                <span className="hidden sm:inline">Engine</span>
              </button>
            </div>
          </div>
        </nav>
      )}

      <div className="mx-auto max-w-6xl pb-20">
        {view === 'dashboard' && (
          <Dashboard onStartNew={() => setView('create')} onStudy={handleStudy} onViva={handleViva} />
        )}
        
        {view === 'create' && (
          <InputForm onCancel={() => setView('dashboard')} />
        )}

        {view === 'study' && selectedDeck && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-8">
              <button onClick={() => setView('dashboard')} className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 font-bold text-sm transition-colors">
                <ChevronLeft size={18} />
                Back to Decks
              </button>
              <h1 className="text-xl font-black">{selectedDeck.title}</h1>
              <div className="w-24"></div>
            </div>
            <FlashcardViewer cards={selectedDeck.cards} />
          </div>
        )}

        {view === 'viva' && selectedDeck && (
          <VivaRoom deck={selectedDeck} onExit={() => setView('dashboard')} />
        )}
      </div>

      <SettingsModal
        isOpen={isSettingsOpen || (!hasConfig && decks.length === 0)}
        onClose={() => setSettingsOpen(false)}
      />
    </main>
  );
}
