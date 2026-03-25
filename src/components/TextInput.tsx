import React, { useState, useRef, useEffect } from 'react';
import { EmojiPicker } from './EmojiPicker';
import type { Emoji } from '../types';

export const TextInput: React.FC = () => {
  const [text, setText] = useState('');
  const [showPicker, setShowPicker] = useState(false);
  const [pickerPosition, setPickerPosition] = useState<'top' | 'bottom'>('top');
  const [pickerMaxHeight, setPickerMaxHeight] = useState<number | undefined>(undefined);
  const pickerRef = useRef<HTMLDivElement>(null);

  const handleEmojiSelect = (emoji: Emoji) => {
    setText((prev) => prev + emoji.char);
    setShowPicker(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setShowPicker(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const togglePicker = () => {
    if (!showPicker && pickerRef.current) {
      const rect = pickerRef.current.getBoundingClientRect();
      const pickerHeight = 400;
      const spaceAbove = rect.top;
      const spaceBelow = window.innerHeight - rect.bottom;
      
      if (spaceAbove < pickerHeight && spaceBelow > spaceAbove) {
        setPickerPosition('bottom');
        setPickerMaxHeight(Math.max(200, spaceBelow - 20));
      } else {
        setPickerPosition('top');
        setPickerMaxHeight(Math.max(200, spaceAbove - 20));
      }
      setShowPicker(true);
    } else {
      setShowPicker(!showPicker);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-4">
      <div className="flex gap-2 items-center">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        
        <div 
          className="relative"
          ref={pickerRef}
        >
          <button
            onClick={togglePicker}
            className="w-12 h-12 flex items-center justify-center text-2xl bg-gray-100 hover:bg-gray-200 rounded-full transition-colors border shrink-0"
            aria-label="Toggle emoji picker"
          >
            😀
          </button>

          {showPicker && (
            <div className={`absolute right-0 z-50 ${pickerPosition === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'}`}>
              <EmojiPicker 
                onEmojiSelect={handleEmojiSelect} 
                onClose={() => setShowPicker(false)}
                style={pickerMaxHeight ? { maxHeight: `${pickerMaxHeight}px` } : undefined}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
