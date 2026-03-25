import React from 'react';
import { Emoji } from '../types';

interface EmojiGridProps {
  emojis: Emoji[];
  onSelect: (emoji: Emoji) => void;
}

export const EmojiGrid: React.FC<EmojiGridProps> = ({ emojis, onSelect }) => {
  if (emojis.length === 0) {
    return <div className="p-4 text-center text-gray-500">No emojis found</div>;
  }

  return (
    <div className="grid grid-cols-6 gap-2 p-2">
      {emojis.map((emoji) => (
        <button
          key={emoji.id}
          onClick={() => onSelect(emoji)}
          className="text-2xl hover:bg-gray-100 p-1 rounded cursor-pointer transition-colors"
          title={emoji.name}
          aria-label={emoji.name}
        >
          {emoji.char}
        </button>
      ))}
    </div>
  );
};
