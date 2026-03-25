import React, { useState, useMemo, useEffect, useRef } from 'react';
import { EMOJIS } from '../data/emojis';
import type { Emoji, Category } from '../types';

interface EmojiPickerProps {
  onEmojiSelect: (emoji: Emoji) => void;
  onClose: () => void;
}

export const EmojiPicker: React.FC<EmojiPickerProps> = ({ onEmojiSelect, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [focusedIndex, setFocusedIndex] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const emojiButtonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  // Focus input on mount so typing works immediately
  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  // Filter emojis based on search term
  const filteredEmojis = useMemo(() => {
    return EMOJIS.filter(emoji => 
      emoji.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  // Group emojis by category
  const groupedEmojis = useMemo(() => {
    const groups: Partial<Record<Category, Emoji[]>> = {};
    filteredEmojis.forEach(emoji => {
      if (!groups[emoji.category]) {
        groups[emoji.category] = [];
      }
      groups[emoji.category]!.push(emoji);
    });
    return groups;
  }, [filteredEmojis]);

  const categories: Category[] = ['Smileys', 'Gestures', 'Animals'];

  // Keyboard navigation logic
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (filteredEmojis.length === 0) return;

    const GRID_COLS = 6;
    
    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        setFocusedIndex(prev => Math.min(prev + 1, filteredEmojis.length - 1));
        break;
      case 'ArrowLeft':
        e.preventDefault();
        setFocusedIndex(prev => Math.max(prev - 1, 0));
        break;
      case 'ArrowDown':
        e.preventDefault();
        setFocusedIndex(prev => Math.min(prev + GRID_COLS, filteredEmojis.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setFocusedIndex(prev => Math.max(prev - GRID_COLS, 0));
        break;
      case 'Enter':
        e.preventDefault();
        onEmojiSelect(filteredEmojis[focusedIndex]);
        break;
      case 'Escape':
        e.preventDefault();
        onClose();
        break;
    }
  };

  // Scroll active emoji into view
  useEffect(() => {
    // Only scroll if we have buttons rendered
    if (emojiButtonsRef.current[focusedIndex]) {
      emojiButtonsRef.current[focusedIndex]?.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth'
      });
    }
  }, [focusedIndex]);

  // Reset focus index when search term changes
  useEffect(() => {
    setFocusedIndex(0);
  }, [searchTerm]);

  return (
    <div 
      className="bg-white border rounded-lg shadow-xl w-80 h-96 flex flex-col overflow-hidden"
      // Attach key handler to container but ensure elements inside can bubble up
      onKeyDown={handleKeyDown}
    >
      <div className="p-3 border-b bg-gray-50 flex items-center justify-between">
        <input
          ref={searchInputRef}
          type="text"
          placeholder="Search emojis..."
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
        {filteredEmojis.length === 0 ? (
          <div className="text-center text-gray-500 py-8 text-sm">
            No emojis found 😕
          </div>
        ) : (
          categories.map(category => {
            const categoryEmojis = groupedEmojis[category];
            if (!categoryEmojis?.length) return null;

            return (
              <div key={category} className="mb-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase px-1 mb-2 sticky top-0 bg-white/95 backdrop-blur-sm py-1 z-10 border-b border-gray-100">
                  {category}
                </h3>
                <div className="grid grid-cols-6 gap-1">
                  {categoryEmojis.map((emoji) => {
                    // Calculate global index for keyboard navigation
                    const globalIndex = filteredEmojis.indexOf(emoji);
                    const isFocused = globalIndex === focusedIndex;

                    return (
                      <button
                        key={emoji.id}
                        // Store ref with index matching navigation logic
                        ref={(el) => { emojiButtonsRef.current[globalIndex] = el; }}
                        onClick={() => onEmojiSelect(emoji)}
                        onMouseEnter={() => setFocusedIndex(globalIndex)}
                        className={`
                          text-2xl p-2 rounded transition-all duration-100
                          ${isFocused 
                            ? 'bg-blue-100 ring-2 ring-blue-400 scale-110 z-10 shadow-sm' 
                            : 'hover:bg-gray-100 hover:scale-105 active:scale-95'}
                        `}
                        title={emoji.name}
                        aria-label={emoji.name}
                        aria-selected={isFocused}
                        tabIndex={-1} // Prevent tab stopping on every button
                      >
                        {emoji.char}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>
      
      <div className="text-[10px] text-gray-400 text-center py-2 border-t bg-gray-50">
        Use <kbd className="font-sans px-1 bg-white border rounded">←</kbd> <kbd className="font-sans px-1 bg-white border rounded">↑</kbd> <kbd className="font-sans px-1 bg-white border rounded">↓</kbd> <kbd className="font-sans px-1 bg-white border rounded">→</kbd> to navigate • <kbd className="font-sans px-1 bg-white border rounded">Enter</kbd> to select
      </div>
    </div>
  );
};
