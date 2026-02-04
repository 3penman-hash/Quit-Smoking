
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { SCRIPT_SECTIONS } from '../constants';
import { VideoGenerationState } from '../types';

const VideoGenerator: React.FC = () => {
  const [selectedAct, setSelectedAct] = useState(SCRIPT_SECTIONS[0].id);
  const [state, setState] = useState<VideoGenerationState>({ status: 'idle' });
  const [hasKey, setHasKey] = useState<boolean>(false);

  useEffect(() => {
    const checkKey = async () => {
      // @ts-ignore - Assuming window.aistudio exists in the environment as per instructions
      if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      } else {
        // Fallback for environment without aistudio helper
        setHasKey(!!process.env.API_KEY);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    // @ts-ignore
    if (window.aistudio && typeof window.aistudio.openSelectKey === 'function') {
      await window.aistudio.openSelectKey();
      setHasKey(true); // Proceed assuming success
    }
  };

  const handleGenerate = async () => {
    if (!hasKey) {
      await handleSelectKey();
    }

    const section = SCRIPT_SECTIONS.find(s => s.id === selectedAct);
    if (!section) return;

    setState({ status: 'generating', progress: 'Starting Veo engine...' });

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Cinematic motivational video for quitting smoking. Topic: ${section.title}. Scene description: High contrast, intense atmosphere, slow motion shots of someone breaking free, breathing fresh air, or looking determined in the mirror. Script focus: "${section.content[0]}"`;

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          resolution: '1080p',
          aspectRatio: '16:9'
        }
      });

      setState({ status: 'generating', progress: 'AI is thinking... (this may take 1-3 minutes)' });

      const messages = [
        'Crafting cinematic visuals...',
        'Synthesizing motivational atmosphere...',
        'Finalizing high-resolution output...',
        'Almost ready for your transformation...'
      ];
      let msgIdx = 0;

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        setState(prev => ({ 
          ...prev, 
          progress: messages[msgIdx % messages.length] + ' (polling status...)' 
        }));
        msgIdx++;
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        // Fetch the video bytes using the API key
        const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await response.blob();
        const videoUrl = URL.createObjectURL(blob);
        setState({ status: 'completed', videoUrl });
      } else {
        throw new Error('No video URI returned from operation');
      }

    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setHasKey(false);
        setState({ status: 'error', error: "API Key issues. Please re-select your key." });
      } else {
        setState({ status: 'error', error: err.message || 'Failed to generate video' });
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-700">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-oswald font-extrabold uppercase tracking-tight">AI Motivational <span className="text-red-600">Video Engine</span></h1>
        <p className="text-white/60">Generate a custom cinematic trailer for any phase of your journey using Veo 3.1 AI.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Configuration Panel */}
        <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 space-y-6">
          <div className="space-y-4">
            <label className="block text-xs uppercase font-bold text-red-500 tracking-widest">Select Challenge Phase</label>
            <div className="grid grid-cols-1 gap-2">
              {SCRIPT_SECTIONS.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setSelectedAct(section.id)}
                  className={`p-4 rounded-xl text-left transition-all border ${
                    selectedAct === section.id 
                      ? 'bg-red-600/10 border-red-600 text-white shadow-lg' 
                      : 'bg-black/20 border-white/5 text-white/40 hover:border-white/20'
                  }`}
                >
                  <div className="text-xs uppercase font-bold opacity-50 mb-1">{section.timeRange}</div>
                  <div className="font-oswald uppercase text-lg">{section.title}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-start gap-3">
            <svg className="w-5 h-5 text-yellow-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-xs text-yellow-500/80 leading-relaxed">
              Video generation requires a paid Google Cloud project API key. You will be prompted to select one if not already set.
              <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline ml-1 font-bold">Billing Docs</a>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={state.status === 'generating'}
            className={`w-full py-6 rounded-2xl font-oswald text-2xl uppercase tracking-widest transition-all shadow-xl
              ${state.status === 'generating' 
                ? 'bg-zinc-800 text-white/20 cursor-not-allowed' 
                : 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/20'
              }`}
          >
            {state.status === 'generating' ? 'Generating...' : 'Ignite Engine'}
          </button>
        </div>

        {/* Preview Panel */}
        <div className="bg-black border border-white/10 rounded-3xl overflow-hidden aspect-video flex flex-col items-center justify-center relative group">
          {state.status === 'idle' && (
            <div className="text-center space-y-4 p-8">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10 group-hover:scale-110 transition-transform">
                <svg className="w-10 h-10 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-white/40 font-oswald uppercase tracking-widest">Waiting for Ignition</p>
            </div>
          )}

          {state.status === 'generating' && (
            <div className="text-center space-y-6 p-8">
              <div className="relative h-2 w-48 bg-white/10 rounded-full mx-auto overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-red-600 animate-[progress_2s_ease-in-out_infinite] w-1/3 rounded-full"></div>
              </div>
              <div className="space-y-2">
                <p className="text-xl font-oswald uppercase animate-pulse">{state.progress}</p>
                <p className="text-white/40 text-xs">Don't close this tab. The AI is working hard on your motivation.</p>
              </div>
            </div>
          )}

          {state.status === 'completed' && state.videoUrl && (
            <video 
              src={state.videoUrl} 
              controls 
              autoPlay 
              className="w-full h-full object-cover"
            />
          )}

          {state.status === 'error' && (
            <div className="text-center p-8 space-y-4">
              <div className="w-16 h-16 bg-red-600/20 rounded-full flex items-center justify-center mx-auto text-red-500 border border-red-500/20">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <p className="text-red-500 font-bold">{state.error}</p>
              <button onClick={() => setState({ status: 'idle' })} className="text-xs uppercase underline tracking-widest text-white/40 hover:text-white">Try Again</button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes progress {
          0% { left: -33%; }
          100% { left: 100%; }
        }
      `}</style>
    </div>
  );
};

export default VideoGenerator;
