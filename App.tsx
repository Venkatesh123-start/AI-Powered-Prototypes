import React, { useState } from 'react';
import { Sparkles, Dna, Scroll, Library } from 'lucide-react';
import { generateCharacter } from './services/geminiService';
import { Character, GenerationStatus } from './types';
import PlayerCard from './components/CharacterDisplay';
import DeckList from './components/DeckList';

const App: React.FC = () => {
  const [character, setCharacter] = useState<Character | null>(null);
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [deck, setDeck] = useState<Character[]>([]);

  const handleGenerate = async () => {
    setStatus(GenerationStatus.LOADING);
    setError(null);
    try {
      const newCharacter = await generateCharacter();
      setCharacter(newCharacter);
      setStatus(GenerationStatus.SUCCESS);
    } catch (err) {
      setStatus(GenerationStatus.ERROR);
      setError("The spirits are silent. Try again.");
    }
  };

  const handleSaveToDeck = (charToSave: Character) => {
    // Avoid exact duplicates by ID
    if (!deck.find(c => c.id === charToSave.id)) {
        setDeck(prev => [charToSave, ...prev]);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-workbench font-body overflow-x-hidden text-slate-200">
      
      {/* Title / Hero Section */}
      <div className="text-center pt-8 pb-4 space-y-2 w-full bg-gradient-to-b from-black/80 to-transparent z-10">
        <div className="inline-flex items-center justify-center gap-3">
             <Library className="text-gold-500 w-6 h-6" />
             <h1 className="text-3xl md:text-5xl font-ancient text-transparent bg-clip-text bg-gradient-to-b from-gold-100 via-gold-400 to-gold-700 tracking-tight drop-shadow-sm">
             Hero Forge TCG
             </h1>
             <Library className="text-gold-500 w-6 h-6 transform scale-x-[-1]" />
        </div>
      </div>

      {/* Main Generator Area */}
      <div className="w-full flex flex-col items-center justify-center py-8 min-h-[500px]">
        
        <div className="relative z-10 mb-8">
            {status === GenerationStatus.IDLE && !character && (
            <div className="text-center p-10 border-4 border-double border-mythic-800 rounded-xl bg-black/40 max-w-sm backdrop-blur-sm shadow-2xl">
                <Scroll className="w-12 h-12 text-mythic-600 mx-auto mb-4 opacity-50" />
                <p className="text-mythic-400 font-ancient text-2xl mb-2">Draw a Card</p>
                <p className="text-mythic-600 text-sm font-fantasy">Summon a hero to your collection</p>
            </div>
            )}

            {status === GenerationStatus.LOADING && (
            <div className="flex flex-col items-center justify-center p-12">
                <div className="w-32 h-48 bg-mythic-900/50 rounded-lg border-2 border-gold-600/30 animate-pulse flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-gold-500 animate-spin" />
                </div>
                <p className="text-gold-500 font-ancient text-xl tracking-widest mt-6 animate-pulse">SUMMONING...</p>
            </div>
            )}

            {status === GenerationStatus.ERROR && (
            <div className="text-center p-8 bg-red-950/40 border border-red-800/50 rounded-xl max-w-md backdrop-blur-md">
                <p className="text-red-400 font-ancient text-xl mb-2">Invocation Failed</p>
                <p className="text-red-300 text-sm font-body">{error}</p>
            </div>
            )}

            {/* Active Card Display */}
            {character && status !== GenerationStatus.LOADING && (
            <div className="animate-[float_6s_ease-in-out_infinite]">
                <PlayerCard 
                    key={character.id} 
                    character={character} 
                    onSave={handleSaveToDeck}
                />
            </div>
            )}
        </div>

        {/* Action Button */}
        <div className="z-20">
            <button
            onClick={handleGenerate}
            disabled={status === GenerationStatus.LOADING}
            className={`
                group relative px-12 py-4 bg-gradient-to-b from-mythic-800 to-black
                text-gold-100 font-ancient text-xl tracking-widest uppercase
                rounded-full shadow-[0_0_20px_rgba(0,0,0,0.8)]
                transform transition-all duration-300 
                hover:scale-105 hover:shadow-[0_0_40px_rgba(217,119,6,0.3)] 
                border-2 border-gold-700/50
                active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
                overflow-hidden
            `}
            >
            <span className="relative z-10 flex items-center gap-3">
                {status === GenerationStatus.LOADING ? (
                "Chanting..."
                ) : (
                    <>
                    <Dna className="w-5 h-5 text-gold-400" />
                    <span className="bg-gradient-to-b from-gold-200 to-gold-600 bg-clip-text text-transparent drop-shadow-sm">Summon New Card</span>
                    </>
                )}
            </span>
            
            {/* Button Shine Effect */}
            <div className="absolute inset-0 rounded-full overflow-hidden">
                <div className="absolute top-0 left-[-100%] w-[40%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[25deg] group-hover:animate-[shine_1.5s_infinite]" />
            </div>
            </button>
        </div>
      </div>

      {/* Deck List Section */}
      <div className="w-full max-w-7xl mx-auto pb-20">
         <DeckList deck={deck} />
      </div>

       {/* Tailwind Custom Animation for Shine */}
      <style>{`
        @keyframes shine {
            0% { left: -100%; }
            100% { left: 200%; }
        }
      `}</style>
    </div>
  );
};

export default App;