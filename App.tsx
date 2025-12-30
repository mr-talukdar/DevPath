import React, { useState, useEffect } from 'react';
import { UserState, ViewState, MonthProgress } from './types';
import { ROADMAP_DATA } from './constants';
import { usePersistedState } from './hooks/usePersistedState';
import YearOverview from './components/YearOverview';
import MonthDetail from './components/MonthDetail';
import { Moon, Sun, Terminal } from 'lucide-react';

const App: React.FC = () => {
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // User Progress Persistence
  const [userState, setUserState] = usePersistedState<UserState>('devpath-state-v1', {
    progress: {},
    currentMonthId: 1,
    isDarkMode: false,
    apiKey: process.env.API_KEY
  });

  // Navigation State
  const [view, setView] = useState<ViewState>(ViewState.OVERVIEW);
  const [activeMonthId, setActiveMonthId] = useState<number | null>(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleMonthSelect = (id: number) => {
    setActiveMonthId(id);
    setView(ViewState.MONTH_DETAIL);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToOverview = () => {
    setView(ViewState.OVERVIEW);
    setActiveMonthId(null);
  };

  const handleUpdateProgress = (monthId: number, newProgress: MonthProgress) => {
    setUserState(prev => ({
      ...prev,
      progress: {
        ...prev.progress,
        [monthId]: newProgress
      }
    }));
  };

  const activeMonthData = activeMonthId ? ROADMAP_DATA.find(m => m.id === activeMonthId) : null;
  const activeMonthProgress = activeMonthId 
    ? (userState.progress[activeMonthId] || { days: {}, reflections: {} }) 
    : { days: {}, reflections: {} };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 w-full backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={handleBackToOverview}>
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-3">
                <Terminal className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">
                DevPath
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {view === ViewState.OVERVIEW && (
          <YearOverview 
            userState={userState} 
            onSelectMonth={handleMonthSelect} 
          />
        )}

        {view === ViewState.MONTH_DETAIL && activeMonthData && (
          <MonthDetail 
            month={activeMonthData}
            progress={activeMonthProgress}
            onBack={handleBackToOverview}
            onUpdateProgress={(p) => handleUpdateProgress(activeMonthData.id, p)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 dark:text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} DevPath. Keep shipping.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
