
import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { WORDS } from '../constants';
import { soundManager } from '../utils/sounds';
import { Check, X, Star, Sparkles, Heart, HelpCircle } from 'lucide-react';
import WordIllustration from './WordIllustration';

interface GameScreenProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  onAnswer: (isCorrect: boolean) => void;
  score: number;
}

const GameScreen: React.FC<GameScreenProps> = ({ question, currentIndex, totalQuestions, onAnswer, score }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  useEffect(() => {
    setSelectedOption(null);
    setIsCorrect(null);
  }, [question]);

  const handleOptionClick = (optionDefinition: string) => {
    if (selectedOption) return;

    const correct = optionDefinition === question.correctDefinition;
    setSelectedOption(optionDefinition);
    setIsCorrect(correct);
    
    if (correct) {
      soundManager.playCorrect();
    } else {
      soundManager.playWrong();
    }
    
    onAnswer(correct);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 animate-slide-up flex flex-col gap-6 py-4">
      {/* Stats Bar */}
      <div className="flex justify-between items-center bg-white/60 backdrop-blur-md p-4 rounded-[2rem] border-2 border-white shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-white font-black shadow-lg">
            {currentIndex + 1}
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest text-right">שְׁאֵלָה מִתּוֹךְ {totalQuestions}</span>
            <div className="w-32 h-2.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
              <div 
                className="h-full bg-indigo-400 transition-all duration-700"
                style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-amber-400 px-5 py-2 rounded-2xl shadow-lg border-2 border-white transform hover:scale-105 transition-transform">
          <Star className="w-6 h-6 text-white fill-white" />
          <span className="font-black text-2xl text-white leading-none">{score * 10}</span>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="relative bg-white/90 backdrop-blur-xl rounded-[3.5rem] p-10 border-[6px] border-white shadow-2xl text-center">
        <div className="relative z-10 flex flex-col items-center w-full">
          {/* Mystery Illustration Box */}
          <div className="w-48 h-48 mb-6 relative">
            {selectedOption ? (
              <div className="animate-in zoom-in duration-500 fill-mode-forwards">
                <WordIllustration word={question.correctWord} className="w-48 h-48" />
              </div>
            ) : (
              <div className="w-full h-full bg-slate-100 rounded-[2.5rem] border-4 border-dashed border-slate-200 flex items-center justify-center overflow-hidden animate-pulse">
                <HelpCircle className="w-1/2 h-1/2 text-slate-300" strokeWidth={2.5} />
              </div>
            )}
            
            {/* Reveal Label */}
            {!selectedOption && (
               <div className="absolute -bottom-2 bg-white px-3 py-1 rounded-full shadow-sm border border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                 חַכּוּ לַתְּשׁוּבָה...
               </div>
            )}
          </div>
          
          <div className="min-h-[2.5rem]">
            {selectedOption ? (
              <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-black mb-3 border animate-in slide-in-from-top-2 ${isCorrect ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>
                {isCorrect ? <Sparkles className="w-4 h-4" /> : <Heart className="w-4 h-4" />}
                {isCorrect ? 'כָּל הַכָּבוֹד! תְּשׁוּבָה נְכוֹנָה!' : 'לֹא נוֹרָא, נַסּוּ שׁוּב בַּשְּׁאֵלָה הַבָּאָה!'}
              </div>
            ) : (
              <div className="inline-block px-4 py-1 bg-indigo-50 text-indigo-500 rounded-full text-xs font-black mb-3 border border-indigo-100 uppercase tracking-widest">
                מָה הַפֵּרוּשׁ שֶׁל הַמִּלָּה?
              </div>
            )}
          </div>
          
          <h2 className="text-6xl md:text-7xl font-black text-slate-800 tracking-tight">
            {question.correctWord}
          </h2>
        </div>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((opt, idx) => {
          const isThisOptionSelected = selectedOption === opt.definition;
          const isThisOptionCorrect = opt.definition === question.correctDefinition;
          
          let stateClass = "bg-white/80 border-white text-slate-700 hover:bg-white hover:-translate-y-1 hover:shadow-xl";
          if (selectedOption) {
            if (isThisOptionCorrect) {
              stateClass = "bg-emerald-500 border-emerald-400 text-white shadow-emerald-200 scale-105 z-10";
            } else if (isThisOptionSelected) {
              stateClass = "bg-rose-500 border-rose-400 text-white shadow-rose-200";
            } else {
              stateClass = "bg-slate-100/50 border-slate-100 text-slate-300 opacity-50 scale-95";
            }
          }

          return (
            <button
              key={idx}
              disabled={!!selectedOption}
              onClick={() => handleOptionClick(opt.definition)}
              className={`group relative flex items-center gap-4 p-5 text-right rounded-[2.5rem] border-4 font-bold text-xl transition-all duration-300 backdrop-blur-sm h-full ${stateClass}`}
            >
              <div className="flex-shrink-0 w-16 h-16">
                {/* Small icons in buttons are fine as they represent the answer choices */}
                <WordIllustration word={opt.word} className="w-full h-full" />
              </div>

              <div className="flex-1 flex flex-col items-start text-right">
                <span className="leading-tight text-right w-full">{opt.definition}</span>
              </div>

              {selectedOption && isThisOptionCorrect && (
                <div className="absolute -top-2 -left-2 bg-emerald-400 p-2 rounded-full shadow-lg border-2 border-white animate-bounce">
                  <Check className="w-5 h-5 text-white" strokeWidth={4} />
                </div>
              )}
              {selectedOption && isThisOptionSelected && !isThisOptionCorrect && (
                <div className="absolute -top-2 -left-2 bg-rose-400 p-2 rounded-full shadow-lg border-2 border-white">
                  <X className="w-5 h-5 text-white" strokeWidth={4} />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default GameScreen;
