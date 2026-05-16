import { Deck } from '../types';

export const exportToCSV = (deck: Deck) => {
  const headers = ['Term', 'Etymology', 'Mechanism', 'Clinical Anchor', 'Visual Prompt', 'Image URL'];
  const rows = deck.cards.map(card => [
    card.term,
    card.etymology.replace(/,/g, ';'), // Basic escaping
    card.mechanism.replace(/,/g, ';'),
    card.clinicalAnchor.replace(/,/g, ';'),
    card.visualPrompt.replace(/,/g, ';'),
    card.visualUrl || ''
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${deck.title.replace(/\s+/g, '_')}_flashcards.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
