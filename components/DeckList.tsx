import React from 'react';
import { Character } from '../types';
import PlayerCard from './CharacterDisplay'; // We're reusing the PlayerCard component (which is in CharacterDisplay.tsx)
import { Layers } from 'lucide-react';

interface DeckListProps {
  deck: Character[];
}

const DeckList: React.FC<DeckListProps> = ({ deck }) => {
  if (deck.length === 0) return null;

  return (
    <div className="w-full mt-12 border-t border-mythic-800/50 pt-8">
      <div className="flex items-center gap-3 mb-6 px-4">
        <Layers className="text-gold-500" />
        <h2 className="text-2xl font-ancient text-gold-100">My Deck ({deck.length})</h2>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-4 justify-items-center">
        {deck.map((char, index) => (
          <div key={`${char.id}-${index}`} className="transform hover:scale-105 transition-transform duration-200">
            <PlayerCard character={char} isSavedItem={true} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeckList;