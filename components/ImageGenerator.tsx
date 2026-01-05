
import React, { useState } from 'react';
import { getAI, ensureApiKey, handleAiError } from '../utils/ai';
import { Sparkles, Download, Loader2 } from 'lucide-react';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      // Mandatory for Gemini 3 Pro
      await ensureApiKey();
      
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: prompt }] },
        config: {
          imageConfig: { aspectRatio: "1:1", imageSize: size }
        },
      });

      const parts = response.candidates?.[0]?.content?.parts;
      if (parts) {
        for (const part of parts) {
          if (part.inlineData) {
            setImage(`data:image/png;base64,${part.inlineData.data}`);
            break;
          }
        }
      }
    } catch (e: any) {
      await handleAiError(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bubble-card p-8 shadow-2xl">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2 text-right">
          <label className="text-lg font-black text-slate-700">מה נצייר היום? 🎨</label>
          <input 
            type="text" 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="למשל: דובון גלידה על הירח..."
            className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-400 outline-none font-bold text-lg"
          />
        </div>

        <div className="flex items-center gap-4 justify-end">
          <div className="flex bg-slate-100 p-1 rounded-2xl">
            {(['1K', '2K', '4K'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`px-4 py-2 rounded-xl font-black transition-all ${size === s ? 'bg-white text-blue-500 shadow-sm' : 'text-slate-400'}`}
              >
                {s}
              </button>
            ))}
          </div>
          <span className="font-bold text-slate-500">:גודל תמונה</span>
        </div>

        <button 
          onClick={generate}
          disabled={loading || !prompt}
          className="w-full py-4 bg-blue-500 text-white font-black text-xl rounded-2xl shadow-[0_6px_0_0_#0284c7] hover:translate-y-1 active:translate-y-2 active:shadow-none disabled:opacity-50 flex items-center justify-center gap-3 transition-all"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
          {loading ? 'מצייר בקסם...' : 'צור תמונה!'}
        </button>

        {image && (
          <div className="mt-6 flex flex-col items-center gap-4 animate-in fade-in zoom-in">
            <img src={image} alt="Generated content" className="rounded-3xl shadow-xl w-full max-w-sm border-4 border-white" />
            <a 
              href={image} 
              download="magic-image.png"
              className="flex items-center gap-2 px-6 py-2 bg-slate-800 text-white font-bold rounded-full hover:bg-slate-700"
            >
              <Download className="w-4 h-4" /> שמור למחשב
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageGenerator;
