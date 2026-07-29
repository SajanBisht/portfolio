'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Star, GitFork, GitCommitVertical as GitCommit, FolderGit2, Loader as Loader2 } from 'lucide-react';
import LeetCodeHeatmap from './LeetCodeHeatmap';

interface GitHubData { repos: number; stars: number; forks: number; commits: number; }

export default function GitHubActivity() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.github.com/users/SajanBisht')
      .then((r) => r.json())
      .then((d) => setData({ repos: d.public_repos || 15, stars: 50, forks: 10, commits: 500 }))
      .catch(() => setData({ repos: 15, stars: 50, forks: 10, commits: 500 }))
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    { icon: FolderGit2, label: 'Public Repos', value: data?.repos },
    { icon: Star, label: 'Stars Earned', value: data?.stars },
    { icon: GitFork, label: 'Forks', value: data?.forks },
    { icon: GitCommit, label: 'Commits', value: data?.commits },
  ];

  return (
    <section id="activity" className="py-24 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-14"
      >
        <p className="section-label mb-3">09 — Activity</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Coding Activity</h2>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border-subtle)] rounded-xl overflow-hidden mb-6">
        {statCards.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.4, ease: 'easeOut' }}
            className="bg-background p-6 text-center"
          >
            <s.icon className="w-5 h-5 text-[var(--text-secondary)] mx-auto mb-3" strokeWidth={1.5} />
            <div className="text-2xl font-bold tabular-nums text-[var(--text-primary)]">
              {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : s.value}
            </div>
            <div className="text-[12px] text-[var(--text-secondary)] mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <LeetCodeHeatmap />
    </section>
  );
}
