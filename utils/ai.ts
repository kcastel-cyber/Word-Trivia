
import { GoogleGenAI, Type, Modality } from "@google/genai";

/**
 * Creates a fresh instance of GoogleGenAI using the most up-to-date API key.
 */
export const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

/**
 * Checks if the user has selected a paid API key and opens the selection dialog if not.
 */
export const ensureApiKey = async () => {
  if (typeof (window as any).aistudio?.hasSelectedApiKey === 'function') {
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      if (typeof (window as any).aistudio?.openSelectKey === 'function') {
        await (window as any).aistudio.openSelectKey();
      }
    }
  }
};

/**
 * Generates a spectacular 3D-style illustration using Gemini 3 Pro Image (Nano Banana Pro).
 */
export const generateWordIllustration = async (word: string, customPrompt?: string): Promise<string | null> => {
  try {
    // Gemini 3 Pro Image (Nano Banana Pro) requires a selected API key
    await ensureApiKey();
    
    const ai = getAI();
    const basePrompt = customPrompt || `A spectacular high-quality 3D isometric claymorphic sticker of "${word}", soft pastel colors, cute and friendly, white background, matte finish, volumetric lighting, professional digital art, masterpiece.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview', // Upgraded for "Spectacular" results
      contents: { parts: [{ text: basePrompt }] },
      config: {
        imageConfig: { aspectRatio: "1:1", imageSize: "1K" }
      },
    });

    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error: any) {
    await handleAiError(error);
    return null;
  }
};

/**
 * Handles API errors, specifically addressing quota issues and invalid key states.
 */
export const handleAiError = async (error: any): Promise<boolean> => {
  console.error("AI Error encountered:", error);
  
  let errorMessage = "";
  try {
    errorMessage = error?.error?.message || error?.message || JSON.stringify(error);
  } catch (e) {
    errorMessage = "Unknown error";
  }

  const isQuotaError = errorMessage.includes("429") || 
                       errorMessage.includes("RESOURCE_EXHAUSTED") || 
                       errorMessage.includes("quota");

  // Per instructions: handle "Requested entity was not found" by resetting key selection
  const isNotFoundError = errorMessage.includes("Requested entity was not found");

  if (isQuotaError || isNotFoundError) {
    if (typeof (window as any).aistudio?.openSelectKey === 'function') {
      console.warn(isNotFoundError ? "Key invalid/not found. Prompting re-selection." : "Quota reached. Prompting for paid key.");
      (window as any).aistudio.openSelectKey();
    }
    return true;
  }
  
  return false;
};

export const decodeBase64 = (base64: string) => {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
};

export const encodeBase64 = (bytes: Uint8Array) => {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
};

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
