
import React, { useEffect } from 'react';
import { RotateCcw, Home, Star, Trophy, Sparkles } from 'lucide-react';
import { COLORS } from '../constants';
import { soundManager } from '../utils/sounds';

interface SummaryScreenProps {
  score: number;
  total: number;
  onRestart: () => void;
  onMenu: () => void;
}

const SummaryScreen: React.FC<SummaryScreenProps> = ({ score, total, onRestart, onMenu }) => {
  const percentage = (score / total) * 100;
  const isEliteScorer = percentage >= 90; // User requested 90% for victory trumpet
  const isHighScorer = percentage >= 70;

  useEffect(() => {
    if (isHighScorer) {
      // Confetti for anyone doing well (70%+)
      const duration = 4 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 50 * (timeLeft / duration);
        (window as any).confetti({ 
          ...defaults, 
          particleCount, 
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: COLORS.rainbow 
        });
        (window as any).confetti({ 
          ...defaults, 
          particleCount, 
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: COLORS.rainbow 
        });
      }, 250);

      // Trumpet only for the elite (90%+)
      if (isEliteScorer) {
        soundManager.playTrumpet();
      }

      return () => clearInterval(interval);
    }
  }, [isHighScorer, isEliteScorer]);

  const rating = percentage >= 90 ? 'אַלּוּפוּת מוּחְלֶטֶת!' : percentage >= 70 ? 'מְצֻיָּן!' : percentage >= 50 ? 'כָּל הַכָּבוֹד!' : 'הַתְחָלָה טוֹבָה!';

  return (
    <div className="w-full max-w-xl mx-auto text-center animate-slide-up px-4">
      <div className={`bg-white rounded-[3rem] p-12 border-4 shadow-xl mb-10 transition-colors ${isEliteScorer ? 'border-amber-400' : 'border-slate-100'}`}>
        <div className="flex justify-center mb-8">
          <div className={`w-32 h-32 rounded-[2.5rem] flex items-center justify-center relative ${isEliteScorer ? 'bg-amber-100' : 'bg-slate-50'}`}>
            {isEliteScorer ? (
              <Trophy className="w-16 h-16 text-amber-500 animate-bounce" />
            ) : (
              <Star className="w-16 h-16 text-indigo-400" />
            )}
            <div className={`absolute inset-0 blur-2xl opacity-20 animate-pulse ${isEliteScorer ? 'bg-amber-400' : 'bg-indigo-400'}`}></div>
          </div>
        </div>

        <h2 className={`text-5xl font-black mb-2 ${isEliteScorer ? 'text-amber-500' : 'text-slate-800'}`}>
          {rating}
        </h2>
        <p className="text-xl text-slate-500 font-bold mb-10">
          {isEliteScorer ? 'הִגַּעְתֶּם לְשִׂיא הַנִּקּוּד! אַתֶּם מַמָּשׁ מוּמְחִים!' : 'סִיַּמְתֶּם אֶת הַחִידוֹן בְּהַצְלָחָה!'}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
            <span className="block text-slate-400 font-black text-xs uppercase mb-1">תְּשׁוּבוֹת נְכוֹנוֹת</span>
            <span className="text-4xl font-black text-indigo-600">{score}/{total}</span>
          </div>
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
            <span className="block text-slate-400 font-black text-xs uppercase mb-1">נִקּוּד סוֹפִי</span>
            <span className="text-4xl font-black text-emerald-500">{Math.round(percentage)}%</span>
          </div>
        </div>

        <div className="flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star 
              key={s} 
              className={`w-8 h-8 transition-all ${s <= (percentage / 20) ? 'text-amber-400 fill-amber-400 scale-110' : 'text-slate-200 fill-slate-100'}`} 
            />
          ))}
        </div>
        
        {isEliteScorer && (
          <div className="mt-6 flex items-center justify-center gap-2 text-amber-600 font-black animate-pulse">
            <Sparkles className="w-5 h-5" />
            <span>זְכִיתֶם בִּתְרוּעַת הַנִּצָּחוֹן הַמְּיֻחֶדֶת!</span>
            <Sparkles className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <button 
          onClick={onRestart}
          className="w-full py-5 bg-indigo-600 text-white font-black text-2xl rounded-3xl shadow-[0_6px_0_0_#4f46e5] hover:translate-y-[-2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center gap-3"
        >
          <RotateCcw className="w-6 h-6" />
          לְשַׂחֵק שׁוּב
        </button>
        <button 
          onClick={onMenu}
          className="w-full py-5 bg-white text-slate-600 border-2 border-slate-100 font-black text-xl rounded-3xl hover:bg-slate-50 transition-all flex items-center justify-center gap-3"
        >
          <Home className="w-6 h-6" />
          חֲזָרָה לַתַּפְרִיט
        </button>
      </div>
    </div>
  );
};

export default SummaryScreen;
