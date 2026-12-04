import { entries, fallback } from './botKnowledge.js';

const clean = (text) => ` ${text.toLowerCase().replace(/[^a-z0-9-]+/g, ' ').trim()} `;

// Picks the entry whose keywords best match the question
export const botReply = (question) => {
  const text = clean(question);
  let best = null;
  let bestScore = 0;

  entries.forEach((entry) => {
    const score = entry.keywords
      .filter((keyword) => text.includes(clean(keyword)))
      .reduce((total, keyword) => total + (keyword === 'hello' || keyword === 'hi' || keyword === 'hey' ? 1 : 2), 0);
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  });

  return best?.answer || fallback;
};
