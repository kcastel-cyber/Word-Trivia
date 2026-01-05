
import React from 'react';
import { Play, Settings, Rocket, Star, Trophy } from 'lucide-react';
import WordIllustration from './WordIllustration';

interface WelcomeScreenProps {
  onStart: () => void;
  onEditWords: () => void;
  hasCustomWords: boolean;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, onEditWords, hasCustomWords }) => {
  return (
    <div className="w-full max-w-6xl mx-auto py-8 px-4 animate-slide-up flex flex-col items-center">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="relative mb-12 flex justify-center">
          <div className="absolute inset-0 bg-yellow-200 blur-[100px] rounded-full opacity-30 animate-pulse"></div>
          <div className="relative floating">
             <WordIllustration word="חֲלָלִית" className="w-64 h-64 lg:w-80 lg:h-80" />
             <div className="absolute -top-6 -right-6 bg-white p-4 rounded-[2rem] shadow-xl border-4 border-amber-50 animate-bounce">
                <Trophy className="w-12 h-12 text-amber-500" />
             </div>
          </div>
        </div>

        <h1 className="text-6xl lg:text-8xl font-black mb-6 leading-tight">
          <span className="block text-pink-500">חִידוֹן הַמִּלִּים</span>
          <span className="block text-purple-600">הַגָּדוֹל וְהַכֵּיְפִי!</span>
        </h1>
        
        <p className="text-2xl text-slate-700 font-bold mb-10 max-w-xl mx-auto">
          {hasCustomWords 
            ? "מְשַׂחֲקִים עִם הַמִּלִּים הַמְּיֻחָדוֹת שֶׁלָּכֶם! ✨" 
            : "בּוֹאוּ נִלְמַד מִלִּים חֲדָשׁוֹת בְּצּוּרָה מְהַנָּה!"}
          <br/> 
          צִבְרוּ כּוֹכָבִים וַהֲפֹכוּ לְאַלּוּפֵי הַשָּׂפָה! 🏆
        </p>

        <div className="flex flex-col gap-4">
          <button 
            onClick={onStart}
            className="btn-3d-yellow px-16 py-6 rounded-3xl text-3xl font-black text-slate-800 flex items-center gap-4 hover:scale-105 active:scale-95 transition-all mx-auto"
          >
            <Play className="w-8 h-8 text-slate-800 fill-slate-800" />
            הַתְחֵל מִשְׂחָק
          </button>

          <button 
            onClick={onEditWords}
            className="flex items-center gap-2 text-slate-500 font-bold hover:text-indigo-600 transition-colors mx-auto p-2"
          >
            <Settings className="w-5 h-5" />
            עֲרִיכַת מִלִּים שֶׁלִּי
          </button>
        </div>
      </div>

      {/* Steps Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        <div className="bg-emerald-50 p-8 rounded-[3rem] border-[4px] border-emerald-100 flex flex-col items-center text-center">
          <div className="bg-white p-5 rounded-2xl mb-4 shadow-sm text-emerald-500"><Rocket className="w-10 h-10" /></div>
          <h3 className="text-2xl font-black text-emerald-700 mb-2">1. לוֹחֲצִים</h3>
          <p className="text-lg text-emerald-600 font-bold">לוֹחֲצִים עַל כַּפְתּוֹר הַהַתְחָלָה</p>
        </div>
        <div className="bg-orange-50 p-8 rounded-[3rem] border-[4px] border-orange-100 flex flex-col items-center text-center">
          <div className="bg-white p-5 rounded-2xl mb-4 shadow-sm text-orange-500"><Star className="w-10 h-10" /></div>
          <h3 className="text-2xl font-black text-orange-700 mb-2">2. קוֹרְאִים</h3>
          <p className="text-lg text-orange-600 font-bold">קוֹרְאִים אֶת הַפֵּרוּשׁ וּבוֹחֲרִים מִלָּה</p>
        </div>
        <div className="bg-blue-50 p-8 rounded-[3rem] border-[4px] border-blue-100 flex flex-col items-center text-center">
          <div className="bg-white p-5 rounded-2xl mb-4 shadow-sm text-blue-500"><Trophy className="w-10 h-10" /></div>
          <h3 className="text-2xl font-black text-blue-700 mb-2">3. מְנַצְּחִים</h3>
          <p className="text-lg text-blue-600 font-bold">אוֹסְפִים כּוֹכָבִים וּמְנַצְּחִים!</p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
