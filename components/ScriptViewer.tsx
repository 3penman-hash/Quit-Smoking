
import React from 'react';
import { SCRIPT_SECTIONS } from '../constants';

const ScriptViewer: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-12 py-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-oswald font-extrabold tracking-tighter uppercase">The Freedom <span className="text-red-600">Script</span></h1>
        <p className="text-white/60 text-lg">5-Minute Motivational Blueprint to Quit Smoking in 30 Days</p>
      </div>

      {SCRIPT_SECTIONS.map((section, idx) => (
        <article key={section.id} className="relative group">
          {/* Timeline Connector */}
          {idx < SCRIPT_SECTIONS.length - 1 && (
            <div className="absolute left-[-2rem] top-12 bottom-[-3rem] w-[1px] bg-gradient-to-b from-red-600 to-transparent hidden md:block"></div>
          )}
          
          <div className="bg-zinc-900/30 border border-white/5 p-8 rounded-3xl hover:border-red-600/30 transition-all duration-500">
            <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-black px-2 py-1 bg-red-600/20 text-red-500 rounded border border-red-500/30 uppercase tracking-widest">
                  ACT {idx + 1}
                </span>
                <h2 className="text-2xl font-oswald uppercase tracking-tight">{section.title}</h2>
              </div>
              <span className="font-mono text-white/40 text-sm tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/10">
                {section.timeRange}
              </span>
            </div>

            <div className="space-y-6 text-white/80 leading-relaxed text-lg italic">
              {section.content.map((para, pIdx) => (
                <p key={pIdx} className="pl-4 border-l-2 border-white/5 group-hover:border-red-600/50 transition-colors">
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-white/5">
              <p className="text-xs uppercase font-bold text-red-500 tracking-[0.2em] mb-4">Coach Punch Line</p>
              <p className="text-xl font-oswald uppercase tracking-wide text-white">
                "{section.coachLine}"
              </p>
            </div>
          </div>
        </article>
      ))}

      <div className="bg-red-600 p-8 rounded-3xl text-center space-y-4 shadow-2xl shadow-red-600/20">
        <h3 className="text-3xl font-oswald uppercase">Final Power Close</h3>
        <p className="text-xl italic font-light">"Today, make a decision. You are not a slave to cigarettes. You are someone’s hope. You are your family’s pride. You are the owner of your future."</p>
        <div className="pt-4 flex justify-center gap-4 text-sm font-bold uppercase tracking-widest">
          <span>I did it.</span>
          <span>•</span>
          <span>I'm strong.</span>
          <span>•</span>
          <span>I'm free.</span>
        </div>
      </div>
    </div>
  );
};

export default ScriptViewer;
