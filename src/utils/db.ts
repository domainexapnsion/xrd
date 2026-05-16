import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { Deck, Settings } from '../types';

interface FlashcardDB extends DBSchema {
  decks: {
    key: string;
    value: Deck;
  };
  settings: {
    key: 'current';
    value: Settings;
  };
}

let dbPromise: Promise<IDBPDatabase<FlashcardDB>>;

const getDB = () => {
  if (!dbPromise) {
    dbPromise = openDB<FlashcardDB>('flashcard-generator-db', 1, {
      upgrade(db) {
        db.createObjectStore('decks', { keyPath: 'id' });
        db.createObjectStore('settings');
      },
    });
  }
  return dbPromise;
};

export const saveDeck = async (deck: Deck) => {
  const db = await getDB();
  await db.put('decks', deck);
};

export const getAllDecks = async () => {
  const db = await getDB();
  return db.getAll('decks');
};

export const deleteDeck = async (id: string) => {
  const db = await getDB();
  await db.delete('decks', id);
};

export const saveSettings = async (settings: Settings) => {
  const db = await getDB();
  await db.put('settings', settings, 'current');
};

export const getSettings = async () => {
  const db = await getDB();
  return db.get('settings', 'current');
};
