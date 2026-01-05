
import React from 'react';
import { 
  Smile, 
  MessageSquare, 
  Smartphone, 
  Droplets, 
  Flame, 
  Music, 
  Puzzle, 
  Wind, 
  Soup, 
  Rocket, 
  Armchair, 
  Umbrella, 
  Pizza, 
  Cake, 
  User,
  HelpCircle 
} from 'lucide-react';
import { WORDS } from '../constants';

interface WordIllustrationProps {
  word: string;
  className?: string;
}

const IconMap: Record<string, any> = {
  Smile,
  MessageSquare,
  Smartphone,
  Droplets,
  Flame,
  Music,
  Puzzle,
  Wind,
  Soup,
  Rocket,
  Armchair,
  Umbrella,
  Pizza,
  Cake,
  User,
};

const WordIllustration: React.FC<WordIllustrationProps> = ({ word, className = "" }) => {
  const wordData = WORDS.find(w => w.word === word);
  const iconName = wordData?.icon || 'HelpCircle';
  const IconComponent = IconMap[iconName] || HelpCircle;
  const bgColor = wordData?.color || 'bg-slate-200';

  return (
    <div className={`relative group ${className}`}>
      {/* Dynamic Background Glow */}
      <div className={`absolute inset-0 ${bgColor} blur-2xl opacity-20 group-hover:opacity-40 transition-all rounded-full`}></div>
      
      <div className={`relative w-full h-full ${bgColor} rounded-[2.5rem] border-4 border-white shadow-lg flex items-center justify-center overflow-hidden transform transition-all duration-500 group-hover:scale-105 group-hover:rotate-3`}>
        <div className="text-white drop-shadow-md w-full flex justify-center">
          <IconComponent size="50%" strokeWidth={2.5} />
        </div>
        
        {/* Glossy Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/40 pointer-events-none"></div>
      </div>
    </div>
  );
};

export default WordIllustration;
