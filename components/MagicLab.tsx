
import React, { useState } from 'react';
import { Sparkles, Image as ImageIcon, MessageSquare, Video, ArrowRight, Wand2, ArrowLeft } from 'lucide-react';
import ImageGenerator from './ImageGenerator';
import ImageEditor from './ImageEditor';
import VideoAnimator from './VideoAnimator';
import LiveTutor from './LiveTutor';

type Feature = 'GENERATE' | 'EDIT' | 'ANIMATE' | 'TUTOR';

const MagicLab: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeFeature, setActiveFeature] = useState<Feature | null>(null);

  const features = [
    { id: 'GENERATE', name: 'צייר לי מילה', icon: ImageIcon, color: 'text-blue-500', bg: 'bg-blue-50', desc: 'תנו לדמיון שלכם להפוך לתמונה' },
    { id: 'EDIT', name: 'קסם התמונות', icon: Wand2, color: 'text-pink-500', bg: 'bg-pink-50', desc: 'שנו והוסיפו דברים לתמונות שלכם' },
    { id: 'ANIMATE', name: 'תמונה זזה', icon: Video, color: 'text-orange-500', bg: 'bg-orange-50', desc: 'הפכו תמונה לסרטון קצר ומדהים' },
    { id: 'TUTOR', name: 'החבר המדבר', icon: MessageSquare, color: 'text-emerald-500', bg: 'bg-emerald-50', desc: 'דברו עם אלפי ולמדו מילים חדשות' },
  ] as const;

  if (activeFeature) {
    return (
      <div className="w-full max-w-4xl animate-slide-up">
        <button 
          onClick={() => setActiveFeature(null)}
          className="mb-6 flex items-center gap-2 px-6 py-2 bg-white rounded-full text-slate-500 font-bold shadow-sm border border-slate-100 hover:bg-slate-50 transition-all"
        >
          <ArrowRight className="w-5 h-5" /> חזרה למעבדה
        </button>
        <div className="bg-white rounded-[2.5rem] p-2 border border-slate-100 shadow-xl overflow-hidden">
          {activeFeature === 'GENERATE' && <ImageGenerator />}
          {activeFeature === 'EDIT' && <ImageEditor />}
          {activeFeature === 'ANIMATE' && <VideoAnimator />}
          {activeFeature === 'TUTOR' && <LiveTutor />}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl animate-slide-up">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm font-bold mb-4">
          <Sparkles className="w-4 h-4" />
          טכנולוגיית בינה מלאכותית
        </div>
        <h2 className="text-5xl font-black text-slate-800 mb-4">מעבדת הקסמים 🧪</h2>
        <p className="text-xl text-slate-500 font-medium">המקום שבו הדמיון שלכם פוגש את הטכנולוגיה</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((f) => (
          <button
            key={f.id}
            onClick={() => setActiveFeature(f.id)}
            className="group flex flex-col items-start p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all text-right overflow-hidden relative"
          >
            <div className={`w-16 h-16 ${f.bg} ${f.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <f.icon className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-2">{f.name}</h3>
            <p className="text-slate-500 font-medium">{f.desc}</p>
            <div className="absolute bottom-6 left-6 w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
              <ArrowLeft className="w-5 h-5" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MagicLab;
