
import React from 'react';
import { DayProgress, ChallengePhase } from '../types';
import { SCRIPT_SECTIONS } from '../constants';

interface DashboardProps {
  progress: DayProgress[];
  onToggleDay: (day: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ progress, onToggleDay }) => {
  const completedCount = progress.filter(d => d.completed).length;
  const percentage = Math.round((completedCount / 30) * 100);

  const getPhaseForDay = (day: number): ChallengePhase => {
    if (day <= 7) return ChallengePhase.BREAKING_TRIGGERS;
    if (day <= 15) return ChallengePhase.MIND_GAMES;
    if (day <= 25) return ChallengePhase.HABIT_TRANSFORMATION;
    return ChallengePhase.FINAL_BOSS;
  };

  const currentDay = progress.find(d => !d.completed)?.day || 30;
  const currentPhase = getPhaseForDay(currentDay);
  const phaseData = SCRIPT_SECTIONS.find(s => s.phase === currentPhase);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Progress Section */}
      <section className="bg-gradient-to-br from-zinc-900 to-black rounded-3xl p-8 border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
          <div className="relative h-32 w-32 flex-shrink-0">
            <svg className="h-full w-full" viewBox="0 0 100 100">
              <circle className="text-white/10 stroke-current" strokeWidth="8" cx="50" cy="50" r="40" fill="transparent" />
              <circle 
                className="text-red-600 stroke-current transition-all duration-1000 ease-out" 
                strokeWidth="8" 
                strokeDasharray={`${percentage * 2.51}, 251.2`} 
                strokeLinecap="round" 
                cx="50" cy="50" r="40" 
                fill="transparent" 
                transform="rotate(-90 50 50)" 
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-oswald text-3xl font-bold">
              {percentage}%
            </div>
          </div>

          <div className="text-center md:text-left space-y-2">
            <h1 className="text-4xl md:text-5xl font-oswald font-extrabold tracking-tighter uppercase leading-tight">
              Day <span className="text-red-500">{currentDay}</span> of 30
            </h1>
            <p className="text-white/60 text-lg max-w-md">
              Current Mission: <span className="text-white font-semibold">{currentPhase}</span>
            </p>
          </div>
          
          <div className="ml-auto bg-white/5 border border-white/10 p-4 rounded-2xl hidden lg:block">
            <p className="text-xs uppercase text-white/40 mb-1">Coach Tip</p>
            <p className="italic text-white/80">"{phaseData?.coachLine}"</p>
          </div>
        </div>
      </section>

      {/* Grid of Days */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-oswald uppercase tracking-wide">The Road to Freedom</h2>
          <span className="text-xs text-white/40 uppercase tracking-widest">{completedCount} Days Complete</span>
        </div>
        
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-3">
          {progress.map((day) => (
            <button
              key={day.day}
              onClick={() => onToggleDay(day.day)}
              className={`
                aspect-square rounded-xl flex flex-col items-center justify-center transition-all duration-300 transform
                ${day.completed 
                  ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)] scale-95' 
                  : 'bg-white/5 border border-white/10 hover:border-red-500/50 hover:bg-white/10'
                }
              `}
            >
              <span className="text-xs font-bold opacity-50 uppercase leading-none mb-1">Day</span>
              <span className="text-lg font-oswald font-bold leading-none">{day.day}</span>
              {day.completed && (
                <svg className="w-3 h-3 mt-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Action Plan for current phase */}
      <section className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1 bg-red-600 rounded-full"></div>
          <h2 className="text-2xl font-oswald uppercase tracking-wide">Phase Action Plan</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-red-500 font-bold uppercase text-xs tracking-widest">Strategies</h3>
            <ul className="space-y-3">
              {phaseData?.actionPlan.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/80 group">
                  <span className="mt-1 h-5 w-5 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-[10px] group-hover:bg-red-600 group-hover:border-red-600 transition-colors">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-red-500 font-bold uppercase text-xs tracking-widest">Daily Focus</h3>
            <div className="p-6 bg-black/40 rounded-2xl border border-white/5">
              <p className="text-lg text-white/90 font-medium leading-relaxed mb-4">
                "{phaseData?.content[0]}"
              </p>
              <div className="flex items-center justify-between text-xs text-white/40">
                <span>Phase Duration: {phaseData?.timeRange.split('–')[0]} - {phaseData?.timeRange.split('–')[1]}</span>
                <span className="px-2 py-1 bg-white/5 rounded-md uppercase">High Intensity</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
