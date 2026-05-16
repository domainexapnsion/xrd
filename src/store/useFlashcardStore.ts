import { create } from 'zustand';
import { Deck, Settings, Flashcard } from '../types';
import * as db from '../utils/db';

interface FlashcardState {
  decks: Deck[];
  settings: Settings | null;
  isGenerating: boolean;
  generationProgress: number; // 0 to 100
  generationStatus: string;

  // Actions
  loadInitialData: () => Promise<void>;
  addDeck: (deck: Deck) => Promise<void>;
  removeDeck: (id: string) => Promise<void>;
  updateSettings: (settings: Settings) => Promise<void>;
  setGenerating: (isGenerating: boolean, status?: string, progress?: number) => void;
}

export const useFlashcardStore = create<FlashcardState>((set, get) => ({
  decks: [],
  settings: null,
  isGenerating: false,
  generationProgress: 0,
  generationStatus: '',

  loadInitialData: async () => {
    const [decks, settings] = await Promise.all([
      db.getAllDecks(),
      db.getSettings(),
    ]);
    set({ 
      decks, 
      settings: settings || { 
        provider: 'openai', 
        apiKey: '', 
        model: 'gpt-4-turbo-preview', 
        defaultCardCount: 10 
      } 
    });
  },

  addDeck: async (deck) => {
    await db.saveDeck(deck);
    set((state) => ({ decks: [...state.decks, deck] }));
  },

  removeDeck: async (id) => {
    await db.deleteDeck(id);
    set((state) => ({ decks: state.decks.filter((d) => d.id !== id) }));
  },

  updateSettings: async (settings) => {
    await db.saveSettings(settings);
    set({ settings });
  },

  setGenerating: (isGenerating, status = '', progress = 0) => {
    set({ isGenerating, generationStatus: status, generationProgress: progress });
  },
}));
