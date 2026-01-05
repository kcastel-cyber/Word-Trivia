
import React, { useState, useRef } from 'react';
import { getAI, ensureApiKey, handleAiError } from '../utils/ai';
import { Video, Loader2, Upload, Monitor, Smartphone } from 'lucide-react';

const VideoAnimator: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const animate = async () => {
    if (!image) return;
    setLoading(true);
    setVideoUrl(null);
    try {
      // Mandatory for Veo
      await ensureApiKey();

      const ai = getAI();
      const base64Data = image.split(',')[1];
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt || 'Animate this image in a fun and magical way',
        image: {
          imageBytes: base64Data,
          mimeType: 'image/png'
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: aspectRatio
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const finalUrl = `${downloadLink}&key=${process.env.API_KEY}`;
        setVideoUrl(finalUrl);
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
            className="flex flex-col items-center justify-center p-12 border-4 border-dashed border-orange-100 rounded-[2.5rem] bg-orange-50 hover:bg-orange-100 transition-all text-orange-400"
          >
            <Upload className="w-16 h-16 mb-4" />
            <span className="text-xl font-black">העלו תמונה להנפשה</span>
            <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleUpload} />
          </button>
        ) : (
          <img src={image} className="rounded-3xl w-full max-h-[300px] object-contain bg-slate-50 border-2 border-slate-100" />
        )}

        <div className="flex flex-col gap-2 text-right">
          <label className="text-lg font-black text-slate-700">מה יקרה בסרטון? 🎬</label>
          <input 
            type="text" 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="למשל: הדמות מנופפת לשלום..."
            className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-orange-400 outline-none font-bold text-lg"
          />
        </div>

        <div className="flex items-center gap-4 justify-end">
          <div className="flex bg-slate-100 p-1 rounded-2xl">
            <button
              onClick={() => setAspectRatio('16:9')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black transition-all ${aspectRatio === '16:9' ? 'bg-white text-orange-500 shadow-sm' : 'text-slate-400'}`}
            >
              <Monitor className="w-4 h-4" /> לרוחב
            </button>
            <button
              onClick={() => setAspectRatio('9:16')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black transition-all ${aspectRatio === '9:16' ? 'bg-white text-orange-500 shadow-sm' : 'text-slate-400'}`}
            >
              <Smartphone className="w-4 h-4" /> לאורך
            </button>
          </div>
          <span className="font-bold text-slate-500">:פורמט סרטון</span>
        </div>

        <button 
          onClick={animate}
          disabled={loading || !image}
          className="w-full py-4 bg-orange-500 text-white font-black text-xl rounded-2xl shadow-[0_6px_0_0_#ea580c] hover:translate-y-1 active:translate-y-2 active:shadow-none disabled:opacity-50 flex items-center justify-center gap-3 transition-all"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Video />}
          {loading ? 'יוצר סרטון (זה יכול לקחת רגע)...' : 'צור סרטון קסום!'}
        </button>

        {videoUrl && (
          <div className="mt-6 animate-in fade-in zoom-in">
             <video src={videoUrl} controls className="rounded-3xl shadow-2xl border-4 border-white w-full max-w-sm mx-auto" />
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoAnimator;
