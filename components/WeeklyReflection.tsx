import React from 'react';
import { WeeklyReflection as IWeeklyReflection, MonthProgress } from '../types';
import { WEEKS_IN_MONTH } from '../constants';

interface WeeklyReflectionProps {
  monthProgress: MonthProgress;
  onUpdateReflection: (week: number, field: keyof IWeeklyReflection, value: string) => void;
}

const WeeklyReflection: React.FC<WeeklyReflectionProps> = ({ monthProgress, onUpdateReflection }) => {
  const weeks = Array.from({ length: WEEKS_IN_MONTH }, (_, i) => i + 1);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {weeks.map((week) => {
        const data = monthProgress.reflections[week] || { learned: '', improved: '', fixNext: '' };
        return (
          <div key={week} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Week {week} Reflection</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">What I Learned</label>
                <textarea
                  className="w-full text-sm p-2 rounded-md bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-indigo-500 dark:text-slate-200 resize-none"
                  rows={2}
                  placeholder="Key takeaways..."
                  value={data.learned}
                  onChange={(e) => onUpdateReflection(week, 'learned', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">What I Improved</label>
                <textarea
                  className="w-full text-sm p-2 rounded-md bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-green-500 dark:text-slate-200 resize-none"
                  rows={2}
                  placeholder="Wins & improvements..."
                  value={data.improved}
                  onChange={(e) => onUpdateReflection(week, 'improved', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Fix Next Week</label>
                <textarea
                  className="w-full text-sm p-2 rounded-md bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-red-500 dark:text-slate-200 resize-none"
                  rows={2}
                  placeholder="Adjustments needed..."
                  value={data.fixNext}
                  onChange={(e) => onUpdateReflection(week, 'fixNext', e.target.value)}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default WeeklyReflection;
