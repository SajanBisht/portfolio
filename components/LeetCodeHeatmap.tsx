'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Code2, Loader2 } from 'lucide-react';

interface LeetCodeData {
  username: string;
  totalSolved: number;
  difficulty: { easy: number; medium: number; hard: number };
  streak: number;
  totalActiveDays: number;
  submissionCalendar: Record<string, number>;
}

function getIntensity(count: number): string {
  if (count === 0) return 'rgba(14,165,233,0.05)';
  if (count <= 1) return 'rgba(14,165,233,0.2)';
  if (count <= 3) return 'rgba(14,165,233,0.4)';
  if (count <= 5) return 'rgba(14,165,233,0.6)';
  if (count <= 8) return 'rgba(14,165,233,0.8)';
  return 'rgba(14,165,233,1)';
}

export default function LeetCodeHeatmap() {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/leetcode-stats')
      .then((r) => {
        if (!r.ok) throw new Error('API error');
        return r.json();
      })
      .then((d: LeetCodeData) => setData(d))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="glass rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Code2 className="w-4 h-4 text-sky-400" />
          <h3 className="text-sm font-medium text-muted-foreground">LeetCode Submission Activity</h3>
        </div>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-5 h-5 text-sky-400 animate-spin" />
          <span className="text-sm text-muted-foreground ml-2">Fetching LeetCode data...</span>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="glass rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Code2 className="w-4 h-4 text-sky-400" />
          <h3 className="text-sm font-medium text-muted-foreground">LeetCode Submission Activity</h3>
        </div>
        <div className="text-center py-8">
          <p className="text-sm text-muted-foreground">
            Unable to fetch LeetCode data right now.
          </p>
          <a
            href="https://leetcode.com/u/Sajan_Bisht/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 hover:text-sky-300 text-sm mt-2 inline-block"
          >
            View profile on LeetCode
          </a>
        </div>
      </div>
    );
  }

  // Convert submission calendar to sorted array of days
  const entries = Object.entries(data.submissionCalendar)
    .map(([ts, count]) => ({ date: new Date(parseInt(ts) * 1000), count }))
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  // Group into weeks (7-day columns)
  const weeks: { date: Date; count: number }[][] = [];
  let currentWeek: { date: Date; count: number }[] = [];

  entries.forEach((entry) => {
    const day = entry.date.getDay();
    if (day === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push(entry);
  });
  if (currentWeek.length > 0) weeks.push(currentWeek);

  // Show last 52 weeks
  const displayWeeks = weeks.slice(-52);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-sky-400" />
          <h3 className="text-sm font-medium text-muted-foreground">LeetCode Submission Activity</h3>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span><span className="text-sky-400 font-bold">{data.totalSolved}</span> solved</span>
          <span><span className="text-sky-400 font-bold">{data.streak}</span> day streak</span>
          <span><span className="text-sky-400 font-bold">{data.totalActiveDays}</span> active days</span>
        </div>
      </div>

      {/* Difficulty breakdown */}
      <div className="flex gap-3 mb-5 text-xs">
        <span className="px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          Easy: {data.difficulty.easy}
        </span>
        <span className="px-2 py-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">
          Medium: {data.difficulty.medium}
        </span>
        <span className="px-2 py-1 rounded-md bg-rose-500/10 text-rose-400 border border-rose-500/20">
          Hard: {data.difficulty.hard}
        </span>
      </div>

      {/* Heatmap grid */}
      <div className="flex gap-[3px] overflow-x-auto pb-2">
        {displayWeeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px] shrink-0">
            {Array.from({ length: 7 }, (_, di) => {
              const entry = week.find((e) => e.date.getDay() === di);
              const count = entry?.count || 0;
              return (
                <div
                  key={di}
                  className="w-3 h-3 rounded-sm"
                  style={{ backgroundColor: getIntensity(count) }}
                  title={entry ? `${entry.date.toDateString()}: ${count} submissions` : 'No activity'}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-3 text-[10px] text-muted-foreground">
        <span>Less</span>
        <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(14,165,233,0.05)' }} />
        <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(14,165,233,0.2)' }} />
        <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(14,165,233,0.4)' }} />
        <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(14,165,233,0.6)' }} />
        <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(14,165,233,0.8)' }} />
        <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: 'rgba(14,165,233,1)' }} />
        <span>More</span>
      </div>
    </motion.div>
  );
}
