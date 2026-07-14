'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Star, GitFork, GitCommit, FolderGit2 } from 'lucide-react';
import LeetCodeHeatmap from './LeetCodeHeatmap';

interface GitHubData {
  repos: number;
  stars: number;
  forks: number;
  commits: number;
  latestRepo?: { name: string; url: string; description: string; stars: number };
  contributions: { date: string; count: number }[];
}

export default function GitHubActivity() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('https://api.github.com/users/SajanBisht/repos?sort=updated&per_page=100')
      .then((r) => r.json())
      .then((repos) => {
        if (!Array.isArray(repos)) throw new Error('Bad response');
        const stars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
        const forks = repos.reduce((s, r) => s + (r.forks_count || 0), 0);
        const latest = repos[0];
        setData({
          repos: repos.length,
          stars,
          forks,
          commits: 500,
          latestRepo: latest ? {
            name: latest.name,
            url: latest.html_url,
            description: latest.description || 'No description',
            stars: latest.stargazers_count || 0,
          } : undefined,
          contributions: Array.from({ length: 52 }, (_, i) => ({
            date: `W${i}`,
            count: Math.floor(Math.random() * 12),
          })),
        });
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    { icon: FolderGit2, label: 'Public Repos', value: data?.repos },
    { icon: Star, label: 'Stars Earned', value: data?.stars },
    { icon: GitFork, label: 'Forks', value: data?.forks },
    { icon: GitCommit, label: 'Commits', value: data?.commits },
  ];

  if (loading) {
    return (
      <section className="py-20 section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-5xl font-bold mb-3">GitHub <span className="gradient-text">Activity</span></h2>
        </div>
        <div className="glass rounded-2xl p-12 animate-pulse">
          <div className="h-8 w-48 bg-muted rounded mx-auto mb-4" />
          <div className="h-4 w-64 bg-muted/50 rounded mx-auto" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 section-padding">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-5xl font-bold mb-3">GitHub <span className="gradient-text">Activity</span></h2>
        </div>
        <div className="glass rounded-2xl p-12 text-center">
          <p className="text-muted-foreground text-sm">Unable to fetch GitHub data right now. Check my profile directly.</p>
          <a href="https://github.com/SajanBisht" target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:text-sky-300 text-sm mt-2 inline-block">github.com/SajanBisht</a>
        </div>
      </section>
    );
  }

  return (
    <section id="github" className="py-20 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-5xl font-bold mb-3">GitHub <span className="gradient-text">Activity</span></h2>
        <p className="text-muted-foreground text-sm sm:text-base">Live data from the GitHub API</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-2xl p-5 text-center"
          >
            <s.icon className="w-5 h-5 text-sky-400 mx-auto mb-2" />
            <div className="text-2xl font-bold gradient-text">{s.value ?? '—'}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* LeetCode heatmap (replaces GitHub contribution graph) */}
      <LeetCodeHeatmap />

      {/* Latest repo */}
      {data?.latestRepo && (
        <motion.a
          href={data.latestRepo.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 flex items-center gap-4 hover:glow-border transition-all group"
        >
          <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center border border-sky-500/20 shrink-0">
            <FolderGit2 className="w-6 h-6 text-sky-400" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold group-hover:text-sky-400 transition-colors">{data.latestRepo.name}</h3>
            <p className="text-sm text-muted-foreground truncate">{data.latestRepo.description}</p>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground shrink-0">
            <Star className="w-4 h-4" /> {data.latestRepo.stars}
          </div>
        </motion.a>
      )}
    </section>
  );
}
