
import React, { useState } from 'react';
import { Save, X, Info, Trash2, ListPlus } from 'lucide-react';
import { WordItem } from '../types';

interface WordEditorProps {
  initialWords: WordItem[];
  onSave: (words: WordItem[]) => void;
  onCancel: () => void;
}

const WordEditor: React.FC<WordEditorProps> = ({ initialWords, onSave, onCancel }) => {
  const [inputText, setInputText] = useState(
    initialWords.length > 0 
      ? initialWords.map(w => `${w.word}: ${w.definition}`).join('\n') 
      : ""
  );
  const [error, setError] = useState<string | null>(null);

  const handleSave = () => {
    const lines = inputText.split('\n').filter(line => line.trim() !== "");
    const newWords: WordItem[] = [];

    for (const line of lines) {
      const parts = line.split(':');
      if (parts.length < 2) {
        setError(`שגיאה בשורה: "${line}". השתמש בפורמט - מילה: הגדרה`);
        return;
      }
      
      const word = parts[0].trim();
      const definition = parts.slice(1).join(':').trim();

      if (!word || !definition) {
        setError(`שגיאה בשורה: "${line}". חסרה מילה או הגדרה`);
        return;
      }

      newWords.push({
        id: Math.random(),
        word,
        definition,
        color: getRandomColor()
      });
    }

    if (newWords.length < 4) {
      setError("יש להזין לפחות 4 מילים כדי להתחיל את החידון");
      return;
    }

    onSave(newWords);
  };

  const getRandomColor = () => {
    const colors = ['bg-pink-400', 'bg-indigo-500', 'bg-emerald-500', 'bg-blue-400', 'bg-orange-400', 'bg-amber-500', 'bg-rose-400', 'bg-purple-400'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const clearWords = () => {
    if (confirm("האם למחוק את כל המילים שכתבת?")) {
      setInputText("");
      localStorage.removeItem('trivia_custom_words');
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto animate-slide-up">
      <div className="bg-white rounded-[3.5rem] p-10 border-[6px] border-white shadow-2xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-black text-slate-800">הַמִּלִּים שֶׁלִּי ✍️</h2>
          <button onClick={onCancel} className="p-3 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-slate-400" />
          </button>
        </div>

        <div className="bg-blue-50 p-6 rounded-3xl mb-8 border border-blue-100 flex gap-4 items-start">
          <Info className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
          <div className="text-blue-700 font-bold text-lg leading-relaxed">
            כִּתְבוּ כָּל מִלָּה בְּשׁוּרָה חֲדָשָׁה בַּפּוֹרְמָט: 
            <br/>
            <code className="bg-white/50 px-2 rounded">מִלָּה: הַהַגְדָּרָה שֶׁלָּהּ</code>
            <br/>
            <span className="text-sm opacity-80">(לְמָשָׁל: גְּלִידָה: מַאֲכָל מָתוֹק וְקַר שֶׁאוֹכְלִים בַּקַּיִץ)</span>
          </div>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-600 p-4 rounded-2xl mb-6 font-bold text-right">
            {error}
          </div>
        )}

        <textarea
          value={inputText}
          onChange={(e) => { setInputText(e.target.value); setError(null); }}
          placeholder="תַּפּוּחַ: פְּרִי עָגֹל וּמָתוֹק&#10;בַּיִת: מָקוֹם שֶׁגָּרִים בּוֹ..."
          className="w-full h-80 p-6 bg-slate-50 border-4 border-slate-100 rounded-[2rem] focus:border-indigo-400 outline-none font-bold text-xl text-right resize-none placeholder:text-slate-300 transition-all"
          dir="rtl"
        />

        <div className="flex flex-col md:flex-row gap-4 mt-8">
          <button 
            onClick={handleSave}
            className="flex-1 py-5 bg-indigo-600 text-white font-black text-2xl rounded-3xl shadow-[0_6px_0_0_#4338ca] hover:translate-y-[-2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center justify-center gap-3"
          >
            <Save className="w-6 h-6" />
            שְׁמוֹר וְשַׂחֵק
          </button>
          
          <button 
            onClick={clearWords}
            className="px-8 py-5 bg-white text-rose-500 border-2 border-rose-100 font-bold text-xl rounded-3xl hover:bg-rose-50 transition-all flex items-center justify-center gap-2"
          >
            <Trash2 className="w-5 h-5" />
            מְחַק הַכֹּל
          </button>
        </div>
      </div>
    </div>
  );
};

export default WordEditor;
