'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Search, ArrowRight, Chrome as Home, Github, Mail, FileText, Briefcase, Code as Code2, Trophy, Terminal, X } from 'lucide-react';

interface Command { id: string; label: string; icon: any; action: () => void; }

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const commands: Command[] = [
    { id: 'home', label: 'Go to Home', icon: Home, action: () => { window.scrollTo({ top: 0, behavior: 'smooth' }); setOpen(false); } },
    { id: 'about', label: 'Go to About', icon: Search, action: () => { document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); } },
    { id: 'projects', label: 'Go to Projects', icon: Code2, action: () => { document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); } },
    { id: 'journey', label: 'Go to Journey', icon: Trophy, action: () => { document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); } },
    { id: 'milestones', label: 'Go to Milestones', icon: Trophy, action: () => { document.getElementById('milestones')?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); } },
    { id: 'cp', label: 'Go to Coding', icon: Terminal, action: () => { document.getElementById('cp')?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); } },
    { id: 'skills', label: 'Go to Skills', icon: Code2, action: () => { document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); } },
    { id: 'experience', label: 'Go to Experience', icon: Briefcase, action: () => { document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); } },
    { id: 'resume', label: 'Go to Resume', icon: FileText, action: () => { document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); } },
    { id: 'contact', label: 'Go to Contact', icon: Mail, action: () => { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); } },
    { id: 'github', label: 'View GitHub', icon: Github, action: () => { window.open('https://github.com/SajanBisht', '_blank'); setOpen(false); } },
    { id: 'leetcode', label: 'View LeetCode', icon: Trophy, action: () => { window.open('https://leetcode.com/u/Sajan_Bisht/', '_blank'); setOpen(false); } },
    { id: 'cf', label: 'View Codeforces', icon: Terminal, action: () => { window.open('https://codeforces.com/profile/Sajan_Bisht', '_blank'); setOpen(false); } },
    { id: 'resume-dl', label: 'Download Resume', icon: FileText, action: () => { const a = document.createElement('a'); a.href = '/assets/resume/sajan_bisht_reume_89.pdf'; a.download = 'sajan_bisht_reume_89.pdf'; a.click(); setOpen(false); } },
  ];

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-start justify-center pt-[20vh] p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="card-surface rounded-xl w-full max-w-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
              <Search className="w-4 h-4 text-[var(--text-tertiary)]" strokeWidth={1.5} />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent text-[14px] outline-none text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
              />
              <button onClick={() => setOpen(false)} className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <p className="text-[13px] text-[var(--text-tertiary)] text-center py-8">No results found.</p>}
              {filtered.map((cmd) => (
                <button
                  key={cmd.id}
                  onClick={cmd.action}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[var(--surface)] transition-colors text-left group"
                >
                  <cmd.icon className="w-4 h-4 text-[var(--text-secondary)] shrink-0" strokeWidth={1.5} />
                  <span className="text-[13px] flex-1 text-[var(--text-primary)]">{cmd.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
