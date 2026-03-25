import React, { useState } from 'react';
import { EMOJIS } from '../data/emojis';
import { Emoji } from '../types';
import { EmojiGrid } from './EmojiGrid';

interface EmojiPickerProps {
  onEmojiSelect: (emoji: Emoji) => void;
}

export const EmojiPicker: React.FC<EmojiPickerProps> = ({ onEmojiSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredEmojis = EMOJIS.filter(emoji => 
    emoji.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white border rounded-lg shadow-xl w-80 h-96 flex flex-col">
      <div className="p-3 border-b">
        <input
          type="text"
          placeholder="Search emojis..."
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex-1 overflow-y-auto">
        <EmojiGrid emojis={filteredEmojis} onSelect={onEmojiSelect} />
      </div>
    </div>
  );
};
