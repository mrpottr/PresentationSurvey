import React, { useState } from 'react';
import SurveyForm from './components/SurveyForm';
import Dashboard from './components/Dashboard';
import { ClipboardList, BarChart3, FileText, Sparkles } from 'lucide-react';
import './App.css';

function App() {
  const [view, setView] = useState('survey');
  const [localResponsesCount, setLocalResponsesCount] = useState(0);

  const handleFormSubmit = (data) => {
    console.log("Form response submitted:", data);
    setLocalResponsesCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Header ── */}
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#030712]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

          {/* Logo */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-sm text-white leading-none block">Beyond Words</span>
              <span className="text-[10px] text-indigo-400 tracking-widest uppercase font-semibold">Research Survey</span>
            </div>
          </div>

          {/* Nav Pills */}
          <nav className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.07] rounded-xl p-1">
            <button
              id="nav-survey"
              onClick={() => setView('survey')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                view === 'survey'
                  ? 'bg-indigo-600 text-white shadow shadow-indigo-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              Survey Form
            </button>
            <button
              id="nav-dashboard"
              onClick={() => setView('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                view === 'dashboard'
                  ? 'bg-indigo-600 text-white shadow shadow-indigo-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              Dashboard
              {localResponsesCount > 0 && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="flex-1 py-10 px-4 sm:px-6">
        {view === 'survey' ? (
          <SurveyForm onFormSubmit={handleFormSubmit} />
        ) : (
          <Dashboard />
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="py-5 border-t border-white/[0.05] text-center text-[11px] text-slate-600">
        © {new Date().getFullYear()} Beyond Words Research · All data used for academic purposes only
      </footer>
    </div>
  );
}

export default App;
