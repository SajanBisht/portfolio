'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Code as Code2, Loader as Loader2 } from 'lucide-react';
import { useTheme } from 'next-themes';

interface LeetCodeData {
  username: string; totalSolved: number; difficulty: { easy: number; medium: number; hard: number };
  streak: number; totalActiveDays: number; submissionCalendar: Record<string, number>;
}

function getIntensityDark(count: number): string {
  if (count === 0) return 'rgba(255,255,255,0.04)';
  if (count <= 1) return 'rgba(255,255,255,0.15)';
  if (count <= 3) return 'rgba(255,255,255,0.3)';
  if (count <= 5) return 'rgba(255,255,255,0.5)';
  if (count <= 8) return 'rgba(255,255,255,0.7)';
  return 'rgba(255,255,255,0.9)';
}

function getIntensityLight(count: number): string {
  // warm brown tones that are visible on light backgrounds
  const r = 26, g = 20, b = 16; // dark brown base (#1a1410)
  if (count === 0) return `rgba(${r},${g},${b},0.04)`;
  if (count <= 1) return `rgba(${r},${g},${b},0.12)`;
  if (count <= 3) return `rgba(${r},${g},${b},0.22)`;
  if (count <= 5) return `rgba(${r},${g},${b},0.36)`;
  if (count <= 8) return `rgba(${r},${g},${b},0.56)`;
  return `rgba(${r},${g},${b},0.82)`;
}

export default function LeetCodeHeatmap() {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/leetcode-stats')
      .then((r) => { if (!r.ok) throw new Error('API error'); return r.json(); })
      .then((d: LeetCodeData) => setData(d))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="card-surface rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <Code2 className="w-4 h-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
        <h3 className="text-sm font-medium text-[var(--text-secondary)]">LeetCode Submission Activity</h3>
      </div>
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-4 h-4 text-[var(--text-secondary)] animate-spin" />
        <span className="text-[13px] text-[var(--text-tertiary)] ml-2">Fetching LeetCode data...</span>
      </div>
    </div>
  );

  if (error || !data) return (
    <div className="card-surface rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <Code2 className="w-4 h-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
        <h3 className="text-sm font-medium text-[var(--text-secondary)]">LeetCode Submission Activity</h3>
      </div>
      <div className="text-center py-8">
        <p className="text-[13px] text-[var(--text-tertiary)]">Unable to fetch LeetCode data right now.</p>
        <a href="https://leetcode.com/u/Sajan_Bisht/" target="_blank" rel="noopener noreferrer" className="text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] mt-2 inline-block underline underline-offset-4">
          View profile on LeetCode
        </a>
      </div>
    </div>
  );

  const { theme } = useTheme();
  const entries = Object.entries(data.submissionCalendar)
    .map(([ts, count]) => ({ date: new Date(parseInt(ts) * 1000), count }))
    .sort((a, b) => a.date.getTime() - b.date.getTime());
  const weeks: { date: Date; count: number }[][] = [];
  let currentWeek: { date: Date; count: number }[] = [];
  entries.forEach((entry) => {
    if (entry.date.getDay() === 0 && currentWeek.length > 0) { weeks.push(currentWeek); currentWeek = []; }
    currentWeek.push(entry);
  });
  if (currentWeek.length > 0) weeks.push(currentWeek);
  const displayWeeks = weeks.slice(-52);
  const isLight = theme === 'light';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="card-surface rounded-xl p-6"
    >
      <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-[var(--text-secondary)]" strokeWidth={1.5} />
          <h3 className="text-sm font-medium text-[var(--text-secondary)]">LeetCode Submission Activity</h3>
        </div>
        <div className="flex items-center gap-4 text-[12px] text-[var(--text-tertiary)]">
          <span><span className="text-[var(--text-primary)] font-semibold">{data.totalSolved}</span> solved</span>
          <span><span className="text-[var(--text-primary)] font-semibold">{data.streak}</span> day streak</span>
          <span><span className="text-[var(--text-primary)] font-semibold">{data.totalActiveDays}</span> active days</span>
        </div>
      </div>

      <div className="flex gap-3 mb-5 text-[11px]">
        <span className="px-2.5 py-1 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)]">Easy: {data.difficulty.easy}</span>
        <span className="px-2.5 py-1 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)]">Medium: {data.difficulty.medium}</span>
        <span className="px-2.5 py-1 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)]">Hard: {data.difficulty.hard}</span>
      </div>

      <div className="flex gap-[3px] overflow-x-auto pb-2">
        {displayWeeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px] shrink-0">
            {Array.from({ length: 7 }, (_, di) => {
              const entry = week.find((e) => e.date.getDay() === di);
              const count = entry?.count || 0;
              return (
                <div
                  key={di}
                  className="w-[12px] h-[12px] rounded-sm"
                  style={{ backgroundColor: isLight ? getIntensityLight(count) : getIntensityDark(count) }}
                  title={entry ? `${entry.date.toDateString()}: ${count} submissions` : 'No activity'}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1.5 mt-3 text-[10px] text-[var(--text-tertiary)]">
        <span>Less</span>
        {(isLight ? [0.04, 0.12, 0.22, 0.36, 0.56, 0.82] : [0.04, 0.15, 0.3, 0.5, 0.7, 0.9]).map((o, idx) => (
          <div key={o} className="w-[12px] h-[12px] rounded-sm" style={{ backgroundColor: isLight ? `rgba(26,20,16,${o})` : `rgba(255,255,255,${[0.04,0.15,0.3,0.5,0.7,0.9][idx]})` }} />
        ))}
        <span>More</span>
      </div>
    </motion.div>
  );
}
