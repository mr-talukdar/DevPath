import React, { useState } from 'react';
import { ArrowLeft, Target, Book, Brain, Trophy } from 'lucide-react';
import { RoadmapMonth, MonthProgress, DayProgress, WeeklyReflection as IWeeklyReflection } from '../types';
import DailyTracker from './DailyTracker';
import WeeklyReflection from './WeeklyReflection';
import GeminiTutor from './GeminiTutor';

interface MonthDetailProps {
  month: RoadmapMonth;
  progress: MonthProgress;
  onBack: () => void;
  onUpdateProgress: (updatedProgress: MonthProgress) => void;
}

const MonthDetail: React.FC<MonthDetailProps> = ({ month, progress, onBack, onUpdateProgress }) => {
  const [activeTab, setActiveTab] = useState<'plan' | 'tracker' | 'reflection'>('plan');
  const [tutorTopic, setTutorTopic] = useState<string | null>(null);

  const handleDayUpdate = (day: number, field: keyof DayProgress, value: boolean) => {
    const newDays = { ...progress.days };
    newDays[day] = { ...newDays[day], [field]: value };
    onUpdateProgress({ ...progress, days: newDays });
  };

  const handleReflectionUpdate = (week: number, field: keyof IWeeklyReflection, value: string) => {
    const newReflections = { ...progress.reflections };
    newReflections[week] = { ...newReflections[week], [field]: value };
    onUpdateProgress({ ...progress, reflections: newReflections });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center text-sm text-slate-500 hover:text-indigo-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Roadmap
      </button>

      <header className="mb-8">
        <div className="flex items-baseline justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              <span className="text-indigo-500 mr-2">Month {month.id}:</span>
              {month.title}
            </h1>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
              Focus on <strong className="text-indigo-600 dark:text-indigo-400">{month.primaryFocus}</strong> and {month.secondaryFocus}.
            </p>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800/50 p-1 rounded-lg mb-8 inline-flex">
        {(['plan', 'tracker', 'reflection'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === tab 
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-sm' 
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-sm">
        
        {activeTab === 'plan' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="flex items-center text-lg font-semibold mb-4 text-slate-800 dark:text-slate-200">
                <Brain className="w-5 h-5 mr-2 text-indigo-500" />
                Key Topics
              </h3>
              <ul className="space-y-3">
                {month.keyTopics.map((topic, i) => (
                  <li key={i} className="flex items-center justify-between group p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors">
                    <span className="text-slate-600 dark:text-slate-300 relative pl-4 before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:bg-slate-300 dark:before:bg-slate-600 before:rounded-full">
                      {topic}
                    </span>
                    <button 
                      onClick={() => setTutorTopic(topic)}
                      className="text-xs text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity hover:underline"
                    >
                      Explain with AI
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center text-lg font-semibold mb-4 text-slate-800 dark:text-slate-200">
                <Target className="w-5 h-5 mr-2 text-rose-500" />
                Monthly Goals
              </h3>
              <ul className="space-y-3">
                {month.goals.map((goal, i) => (
                  <li key={i} className="flex items-start">
                    <div className="mt-1 min-w-[1.25rem] min-h-[1.25rem] border-2 border-slate-200 dark:border-slate-700 rounded mr-3"></div>
                    <span className="text-slate-600 dark:text-slate-300">{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-1 md:col-span-2 mt-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
               <h3 className="flex items-center text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
                <Trophy className="w-4 h-4 mr-2" />
                Boss Level Challenge
              </h3>
               <p className="text-sm text-slate-600 dark:text-slate-400">
                 {month.taskBoss}
               </p>
            </div>
          </div>
        )}

        {activeTab === 'tracker' && (
          <DailyTracker 
            monthId={month.id}
            monthProgress={progress}
            onUpdateDay={handleDayUpdate}
            taskCore={month.taskCore}
            taskSecondary={month.taskSecondary}
            taskBoss={month.taskBoss}
          />
        )}

        {activeTab === 'reflection' && (
          <WeeklyReflection 
            monthProgress={progress}
            onUpdateReflection={handleReflectionUpdate}
          />
        )}
      </div>

      <GeminiTutor 
        topic={tutorTopic || ''} 
        context={month.title}
        isOpen={!!tutorTopic} 
        onClose={() => setTutorTopic(null)} 
      />
    </div>
  );
};

export default MonthDetail;
