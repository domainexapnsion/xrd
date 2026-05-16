export interface Flashcard {
  id: string;
  term: string;
  etymology: string;
  mechanism: string;
  clinicalAnchor: string;
  visualPrompt: string;
  visualUrl?: string;
  status: 'unseen' | 'learning' | 'mastered';
  nextReviewAt: number; // timestamp
  reviewCount: number;
}

export interface Deck {
  id: string;
  title: string;
  createdAt: number;
  cards: Flashcard[];
}

export type AIProvider = 'openai' | 'anthropic' | 'groq' | 'ollama' | 'deepseek' | 'openrouter' | 'custom';

export interface Settings {
  provider: AIProvider;
  apiKey: string;
  model: string;
  baseUrl?: string; // For Ollama, DeepSeek, OpenRouter or custom endpoints
  defaultCardCount: number;
}
