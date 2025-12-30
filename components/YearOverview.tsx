import React from 'react';
import { ROADMAP_DATA } from '../constants';
import { UserState } from '../types';
import { ChevronRight, CheckCircle2, Circle } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, Cell } from 'recharts';

interface YearOverviewProps {
  userState: UserState;
  onSelectMonth: (id: number) => void;
}

const YearOverview: React.FC<YearOverviewProps> = ({ userState, onSelectMonth }) => {
  
  // Calculate completion data for chart
  const chartData = ROADMAP_DATA.map(m => {
    const monthProg = userState.progress[m.id];
    let completedCount = 0;
    if (monthProg) {
      Object.values(monthProg.days).forEach(day => {
        if (day.core || day.secondary || day.boss) completedCount++;
      });
    }
    return {
      name: `M${m.id}`,
      completed: completedCount,
      total: 30 // Approx
    };
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
          Software Engineer <span className="text-indigo-600">Roadmap</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          A disciplined 12-month path from fundamentals to mastery. Track your daily progress, reflect weekly, and build consistently.
        </p>
      </div>

      {/* Mini Activity Chart */}
      <div className="mb-12 h-32 w-full max-w-3xl mx-auto bg-white dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800 p-4 shadow-sm">
         <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{fill: 'transparent'}}
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="completed" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.completed > 0 ? '#6366f1' : '#e2e8f0'} />
                ))}
              </Bar>
            </BarChart>
         </ResponsiveContainer>
      </div>

      {/* Grid Layout for Months */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
        {/* Connecting Line (Visual only, hidden on mobile for simplicity) */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 -z-10 transform -translate-x-1/2"></div>

        {ROADMAP_DATA.map((month, index) => {
          // Determine status based on progress exists
          const hasStarted = userState.progress[month.id] && Object.keys(userState.progress[month.id].days).length > 0;
          const isCurrent = userState.currentMonthId === month.id; // Or just manually selected

          return (
            <div 
              key={month.id}
              onClick={() => onSelectMonth(month.id)}
              className={`
                group relative bg-white dark:bg-slate-900 border rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1
                ${hasStarted ? 'border-indigo-200 dark:border-indigo-900/50' : 'border-slate-200 dark:border-slate-800'}
              `}
            >
              <div className="flex justify-between items-start mb-4">
                <span className={`
                  font-mono text-xs font-bold px-2 py-1 rounded
                  ${hasStarted 
                    ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300' 
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}
                `}>
                  MONTH {month.id}
                </span>
                {hasStarted ? <CheckCircle2 className="w-5 h-5 text-indigo-500" /> : <Circle className="w-5 h-5 text-slate-300 dark:text-slate-700" />}
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {month.title}
              </h3>
              
              <div className="space-y-2 mb-4">
                 <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>
                    {month.primaryFocus}
                 </div>
                 <div className="flex items-center text-sm text-slate-500 dark:text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700 mr-2"></span>
                    {month.secondaryFocus}
                 </div>
              </div>

              <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-medium text-sm mt-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                View Details <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default YearOverview;
