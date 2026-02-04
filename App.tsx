
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import VideoGenerator from './components/VideoGenerator';
import ScriptViewer from './components/ScriptViewer';
import { DayProgress } from './types';

const App: React.FC = () => {
  const [progress, setProgress] = useState<DayProgress[]>(() => {
    const saved = localStorage.getItem('freedom30_progress');
    if (saved) return JSON.parse(saved);
    return Array.from({ length: 30 }, (_, i) => ({ day: i + 1, completed: false }));
  });

  useEffect(() => {
    localStorage.setItem('freedom30_progress', JSON.stringify(progress));
  }, [progress]);

  const toggleDay = (dayNum: number) => {
    setProgress(prev => prev.map(d => d.day === dayNum ? { ...d, completed: !d.completed } : d));
  };

  return (
    <Router>
      <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-oswald font-extrabold gradient-text tracking-tighter uppercase">Freedom30</span>
            <div className="hidden sm:block h-2 w-2 rounded-full bg-red-500 animate-pulse"></div>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-semibold tracking-wide">
            <Link to="/" className="hover:text-red-500 transition-colors">Dashboard</Link>
            <Link to="/script" className="hover:text-red-500 transition-colors">The Script</Link>
            <Link to="/generate" className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-full transition-all text-xs uppercase font-bold tracking-widest shadow-[0_0_15px_rgba(220,38,38,0.4)]">
              AI Video
            </Link>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-grow container mx-auto px-4 py-8 max-w-5xl">
          <Routes>
            <Route path="/" element={<Dashboard progress={progress} onToggleDay={toggleDay} />} />
            <Route path="/script" element={<ScriptViewer />} />
            <Route path="/generate" element={<VideoGenerator />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-white/5 py-8 text-center text-white/40 text-xs">
          <p>© 2024 Freedom30. Take your life back, one breath at a time.</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
