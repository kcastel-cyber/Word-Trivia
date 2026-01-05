
import React, { useState, useRef } from 'react';
import { getAI, handleAiError } from '../utils/ai';
import { Upload, Wand2, Loader2, RefreshCw } from 'lucide-react';

const ImageEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const edit = async () => {
    if (!image || !prompt) return;
    setLoading(true);
    try {
      const ai = getAI();
      const base64Data = image.split(',')[1];
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: 'image/png' } },
            { text: prompt }
          ]
        },
      });

      const parts = response.candidates?.[0]?.content?.parts;
      if (parts) {
        for (const part of parts) {
          if (part.inlineData) {
            setResult(`data:image/png;base64,${part.inlineData.data}`);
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
        {!image ? (
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center p-12 border-4 border-dashed border-pink-100 rounded-[2.5rem] bg-pink-50 hover:bg-pink-100 transition-all text-pink-400"
          >
            <Upload className="w-16 h-16 mb-4" />
            <span className="text-xl font-black">לחץ כאן להעלאת תמונה</span>
            <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleUpload} />
          </button>
        ) : (
          <div className="relative group">
            <img src={image} className="rounded-3xl w-full max-h-[300px] object-contain bg-slate-50 border-2 border-slate-100" />
            <button 
              onClick={() => { setImage(null); setResult(null); }}
              className="absolute top-2 right-2 bg-white/80 p-2 rounded-xl text-slate-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="flex flex-col gap-2 text-right">
          <label className="text-lg font-black text-slate-700">מה תרצו לשנות? ✨</label>
          <input 
            type="text" 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="למשל: תוסיפי משקפי שמש מצחיקים..."
            className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-pink-400 outline-none font-bold text-lg"
          />
        </div>

        <button 
          onClick={edit}
          disabled={loading || !image || !prompt}
          className="w-full py-4 bg-pink-500 text-white font-black text-xl rounded-2xl shadow-[0_6px_0_0_#db2777] hover:translate-y-1 active:translate-y-2 active:shadow-none disabled:opacity-50 flex items-center justify-center gap-3 transition-all"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Wand2 />}
          {loading ? 'עושה קסמים...' : 'שנה את התמונה!'}
        </button>

        {result && (
          <div className="mt-6 flex flex-col items-center gap-4 animate-in fade-in zoom-in">
             <div className="text-pink-500 font-black flex items-center gap-2">
               <Wand2 className="w-5 h-5" /> התוצאה הקסומה:
             </div>
             <img src={result} alt="Edited result" className="rounded-3xl shadow-2xl w-full max-w-sm border-4 border-pink-400" />
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageEditor;
