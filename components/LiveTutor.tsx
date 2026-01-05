
import React, { useState, useEffect, useRef } from 'react';
import { getAI, decodeAudioData, encodeBase64, decodeBase64, handleAiError } from '../utils/ai';
import { Mic, MicOff, Loader2, MessageSquare, Volume2 } from 'lucide-react';
import { Modality } from '@google/genai';

const LiveTutor: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [transcript, setTranscript] = useState<string[]>([]);
  
  const audioCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef(new Set<AudioBufferSourceNode>());

  const startSession = async () => {
    setLoading(true);
    try {
      const ai = getAI();
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            setIsActive(true);
            setLoading(false);
            const source = audioCtxRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = audioCtxRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) int16[i] = inputData[i] * 32768;
              const pcmBlob = {
                data: encodeBase64(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };
              sessionPromise.then(s => s.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioCtxRef.current!.destination);
          },
          onmessage: async (msg) => {
            const audioData = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (audioData) {
              const outCtx = outputCtxRef.current!;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outCtx.currentTime);
              const buffer = await decodeAudioData(decodeBase64(audioData), outCtx, 24000, 1);
              const source = outCtx.createBufferSource();
              source.buffer = buffer;
              source.connect(outCtx.destination);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
              source.onended = () => sourcesRef.current.delete(source);
            }
            if (msg.serverContent?.outputTranscription) {
              setTranscript(prev => [...prev, msg.serverContent!.outputTranscription!.text]);
            }
          },
          onclose: () => setIsActive(false),
          onerror: (e) => {
             console.error("Live API Error:", e);
             setIsActive(false);
             setLoading(false);
          },
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } } },
          systemInstruction: 'אתה מורה חביב לילדים בני 7. השם שלך הוא אלפי. דבר בעברית ברורה וחמה. תעזור לילדים ללמוד מילים חדשות ותהיה תמיד מעודד ומשמח.',
          outputAudioTranscription: {},
        }
      });
      sessionRef.current = await sessionPromise;
    } catch (e: any) {
      await handleAiError(e);
      setLoading(false);
    }
  };

  const stopSession = () => {
    sessionRef.current?.close();
    setIsActive(false);
    for (const s of sourcesRef.current) {
        try { s.stop(); } catch(e) {}
    }
    sourcesRef.current.clear();
  };

  useEffect(() => {
    return () => stopSession();
  }, []);

  return (
    <div className="bubble-card p-8 shadow-2xl flex flex-col items-center text-center">
      <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6 shadow-inner relative">
        <div className={`absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-20 ${isActive ? 'block' : 'hidden'}`}></div>
        <MessageSquare className="w-12 h-12 text-emerald-600" />
      </div>

      <h3 className="text-3xl font-black text-slate-800 mb-2">דברו עם אלפי 🤖</h3>
      <p className="text-lg text-slate-500 font-bold mb-8">אלפי הוא המורה החכם שלנו למילים. תגידו לו שלום!</p>

      <div className="w-full max-w-sm bg-slate-50 rounded-3xl p-6 min-h-[150px] mb-8 border-2 border-slate-100 flex flex-col gap-2 text-right">
        {transcript.length === 0 ? (
          <span className="text-slate-300 font-bold italic">השיחה תופיע כאן...</span>
        ) : (
          transcript.map((t, i) => (
            <div key={i} className="bg-white p-2 rounded-xl shadow-sm text-slate-700 font-bold">
              {t}
            </div>
          ))
        )}
      </div>

      <button 
        onClick={isActive ? stopSession : startSession}
        disabled={loading}
        className={`w-full max-w-xs py-5 rounded-3xl font-black text-2xl flex items-center justify-center gap-3 transition-all shadow-xl ${
          isActive 
            ? 'bg-red-500 text-white shadow-[0_6px_0_0_#b91c1c] active:translate-y-2 active:shadow-none' 
            : 'bg-emerald-500 text-white shadow-[0_6px_0_0_#059669] active:translate-y-2 active:shadow-none'
        }`}
      >
        {loading ? <Loader2 className="animate-spin" /> : isActive ? <MicOff /> : <Mic />}
        {loading ? 'מתחבר...' : isActive ? 'סיים שיחה' : 'התחל לדבר!'}
      </button>

      <div className="mt-6 flex items-center gap-2 text-slate-400 font-bold">
        <Volume2 className="w-4 h-4" />
        <span>ודאו שהרמקולים והמיקרופון פועלים</span>
      </div>
    </div>
  );
};

export default LiveTutor;
