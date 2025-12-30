import React from 'react';
import { Check, Flame } from 'lucide-react';
import { DayProgress, MonthProgress } from '../types';
import { DAYS_IN_MONTH } from '../constants';

interface DailyTrackerProps {
  monthId: number;
  monthProgress: MonthProgress;
  onUpdateDay: (day: number, field: keyof DayProgress, value: boolean) => void;
  taskCore: string;
  taskSecondary: string;
  taskBoss: string;
}

const DailyTracker: React.FC<DailyTrackerProps> = ({ 
  monthId, 
  monthProgress, 
  onUpdateDay,
  taskCore,
  taskSecondary,
  taskBoss
}) => {
  const days = Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1);

  // Calculate streak
  const completedDays = days.filter(d => {
      const day = monthProgress.days[d];
      return day?.core || day?.secondary || day?.boss;
  }).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
            <h3 className="text-lg font-medium text-slate-900 dark:text-white">Daily Tracker</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Build the habit. Small steps, every day.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-full">
            <Flame className="w-4 h-4" />
            <span className="font-mono font-bold">{completedDays}/{DAYS_IN_MONTH} Days Active</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="text-xs uppercase bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3 rounded-tl-lg">Day</th>
              <th className="px-4 py-3 min-w-[200px]">
                <span className="block font-bold text-slate-700 dark:text-slate-200">Core</span>
                <span className="text-[10px] font-normal normal-case block leading-tight mt-0.5">{taskCore}</span>
              </th>
              <th className="px-4 py-3 min-w-[200px]">
                <span className="block font-bold text-slate-700 dark:text-slate-200">Secondary</span>
                <span className="text-[10px] font-normal normal-case block leading-tight mt-0.5">{taskSecondary}</span>
              </th>
              <th className="px-4 py-3 min-w-[200px] rounded-tr-lg">
                <span className="block font-bold text-purple-700 dark:text-purple-300">Boss</span>
                <span className="text-[10px] font-normal normal-case block leading-tight mt-0.5">{taskBoss} (2-3x/wk)</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 border-b border-slate-100 dark:border-slate-800">
            {days.map((day) => {
              const data = monthProgress.days[day] || { core: false, secondary: false, boss: false };
              return (
                <tr key={day} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-slate-500">{day}</td>
                  <td className="px-4 py-3">
                    <label className="flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="w-5 h-5 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700"
                        checked={data.core}
                        onChange={(e) => onUpdateDay(day, 'core', e.target.checked)}
                      />
                    </label>
                  </td>
                  <td className="px-4 py-3">
                    <label className="flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="w-5 h-5 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700"
                        checked={data.secondary}
                        onChange={(e) => onUpdateDay(day, 'secondary', e.target.checked)}
                      />
                    </label>
                  </td>
                  <td className="px-4 py-3 bg-purple-50/30 dark:bg-purple-900/10">
                    <label className="flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="w-5 h-5 text-purple-600 rounded border-purple-300 focus:ring-purple-500 dark:border-purple-600 dark:bg-slate-700"
                        checked={data.boss}
                        onChange={(e) => onUpdateDay(day, 'boss', e.target.checked)}
                      />
                    </label>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DailyTracker;
