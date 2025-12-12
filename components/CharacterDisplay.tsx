import React, { useState, useEffect } from 'react';
import { Character } from '../types';
import { Shield, Sword, Droplet, Image as ImageIcon, Loader2, Save, ScrollText, RefreshCcw } from 'lucide-react';
import { generateCharacterPortrait, generateCharacterBackstory } from '../services/geminiService';

interface PlayerCardProps {
  character: Character;
  onSave?: (character: Character) => void;
  isSavedItem?: boolean; // If true, disables generation features and modifies layout slightly
}

const PlayerCard: React.FC<PlayerCardProps> = ({ character, onSave, isSavedItem = false }) => {
  const [portraitUrl, setPortraitUrl] = useState<string | null>(character.portraitUrl || null);
  const [loadingPortrait, setLoadingPortrait] = useState(false);
  const [backstory, setBackstory] = useState<string | null>(null);
  const [loadingBackstory, setLoadingBackstory] = useState(false);

  // If it's a saved item, we might already have the portrait.
  useEffect(() => {
    if (character.portraitUrl) {
      setPortraitUrl(character.portraitUrl);
    }
  }, [character.portraitUrl]);

  const handleGeneratePortrait = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setLoadingPortrait(true);
    try {
      const url = await generateCharacterPortrait(character);
      setPortraitUrl(url);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingPortrait(false);
    }
  };

  const handleGenerateBackstory = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setLoadingBackstory(true);
    try {
      const story = await generateCharacterBackstory(character);
      setBackstory(story);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingBackstory(false);
    }
  };

  const handleSave = () => {
    if (onSave) {
        // Pass the character with the current portrait URL
        onSave({ ...character, portraitUrl: portraitUrl || undefined });
    }
  };

  // Styles based on card usage (Main vs Deck)
  const cardScale = isSavedItem ? "scale-100" : "scale-100 md:scale-110";
  const cardWidth = isSavedItem ? "w-64" : "w-full max-w-[340px]";
  const textSize = isSavedItem ? "text-xs" : "text-sm";

  return (
    <div className={`relative group ${cardWidth} transition-all duration-300 ${cardScale}`}>
      
      {/* Outer Card Frame/Border */}
      <div className="relative aspect-[2.5/3.5] bg-[#1a1614] rounded-xl p-3 shadow-2xl border-[6px] border-[#4a453e] ring-1 ring-black">
        
        {/* Inner Gold Border */}
        <div className="absolute inset-[6px] border-[2px] border-gold-600 rounded-lg pointer-events-none z-10"></div>
        
        {/* Card Content Container */}
        <div className="h-full flex flex-col bg-[#24211e] rounded border border-[#3d3834] relative overflow-hidden">
            
            {/* Header: Name and Mana */}
            <div className="h-10 bg-[#e3dac9] border-b-2 border-[#8c7b6c] flex items-center justify-between px-3 relative z-20">
                <h3 className="font-ancient font-bold text-gray-900 truncate pr-2 text-sm md:text-base tracking-tight uppercase">
                    {character.name}
                </h3>
                <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-full border-2 border-blue-300 shadow-inner font-bold text-white text-sm font-fantasy">
                    {character.stats.mana}
                </div>
            </div>

            {/* Portrait Area */}
            <div className="relative h-[45%] bg-[#151312] border-b-4 border-[#8c7b6c] group/image overflow-hidden">
                {loadingPortrait ? (
                    <div className="w-full h-full flex flex-col items-center justify-center text-gold-500/50">
                        <Loader2 className="w-8 h-8 animate-spin mb-2" />
                        <span className="text-[10px] uppercase font-fantasy">Painting...</span>
                    </div>
                ) : portraitUrl ? (
                    <img src={portraitUrl} alt="Portrait" className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                         {!isSavedItem && (
                            <button 
                                onClick={handleGeneratePortrait}
                                className="flex flex-col items-center text-mythic-500 hover:text-gold-400 transition-colors"
                            >
                                <ImageIcon className="w-10 h-10 opacity-50 mb-1" />
                                <span className="text-[10px] uppercase font-bold tracking-widest">Generate Art</span>
                            </button>
                         )}
                         {isSavedItem && <ImageIcon className="w-10 h-10 opacity-20 text-white" />}
                    </div>
                )}

                 {/* Regenerate Overlay (Only for main card) */}
                 {!isSavedItem && portraitUrl && !loadingPortrait && (
                    <button 
                        onClick={handleGeneratePortrait}
                        className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-black/80 text-white rounded-full opacity-0 group-hover/image:opacity-100 transition-opacity"
                        title="Regenerate Portrait"
                    >
                        <RefreshCcw size={12} />
                    </button>
                 )}
            </div>

            {/* Type Line */}
            <div className="bg-[#dcd0c0] py-1 px-2 border-b border-[#a89f91] flex items-center gap-2 shadow-sm z-20 relative">
                <span className="text-[10px] font-bold uppercase text-[#5c4d3c] tracking-wider flex-1 truncate">
                    {character.race} - {character.characterClass}
                </span>
                <span className="text-[10px] text-[#5c4d3c] opacity-80 italic">
                    {character.title}
                </span>
            </div>

            {/* Text Box */}
            <div className="flex-1 bg-[#e8e4dc] p-3 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] opacity-50"></div>
                <div className="relative z-10 flex flex-col h-full">
                    <p className={`text-[#2d2a26] font-body italic leading-snug ${textSize}`}>
                        {character.description}
                    </p>
                    
                    <div className="my-2 border-t border-[#c7bfb1] w-full opacity-50"></div>
                    
                    {/* Backstory / Flavor Text */}
                    <div className="flex-1 flex items-center justify-center">
                         {!backstory && !loadingBackstory && !isSavedItem && (
                             <button onClick={handleGenerateBackstory} className="text-[10px] text-mythic-700 hover:text-mythic-900 font-bold uppercase flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
                                 <ScrollText size={10} /> Reveal Lore
                             </button>
                         )}
                         {loadingBackstory && <Loader2 className="w-4 h-4 text-mythic-700 animate-spin" />}
                         {backstory && (
                             <p className="text-[10px] font-serif text-[#5c4d3c] leading-tight text-center">
                                 "{backstory}"
                             </p>
                         )}
                    </div>
                </div>
            </div>

            {/* Footer Stats */}
            <div className="relative z-20">
                {/* Attack / Strength */}
                <div className="absolute -bottom-1 -left-1 w-12 h-12 bg-[radial-gradient(circle,_#fcd34d_0%,_#d97706_100%)] rounded-full border-[3px] border-[#451a03] flex items-center justify-center shadow-lg text-[#451a03] font-black text-xl font-ancient">
                    {character.stats.strength}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[#451a03] drop-shadow-md">
                        <Sword size={14} fill="#451a03" />
                    </div>
                </div>

                {/* Health */}
                <div className="absolute -bottom-1 -right-1 w-12 h-12 bg-[radial-gradient(circle,_#ef4444_0%,_#991b1b_100%)] rounded-full border-[3px] border-[#451a03] flex items-center justify-center shadow-lg text-white font-black text-xl font-ancient">
                    {character.stats.health}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[#7f1d1d] drop-shadow-md">
                        <Droplet size={14} fill="#7f1d1d" />
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Save Button Action (Only for main card) */}
      {!isSavedItem && onSave && (
        <div className="absolute -right-16 top-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0">
            <button 
                onClick={handleSave}
                className="w-12 h-12 bg-green-700 hover:bg-green-600 rounded-full border-2 border-green-400 shadow-lg flex items-center justify-center text-white transition-transform hover:scale-110 active:scale-95"
                title="Save to Deck"
            >
                <Save size={20} />
            </button>
        </div>
      )}
    </div>
  );
};

export default PlayerCard;