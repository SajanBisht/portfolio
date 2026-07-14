'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileDown, FolderGit2, Github, Terminal, Mail, Trophy } from 'lucide-react';

interface Command {
  id: string;
  label: string;
  icon: typeof Search;
  action: () => void;
  shortcut?: string;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  const downloadResume = () => {
    const a = document.createElement('a');
    a.href = '/assets/resume/Sajan_Bisht_Resume.pdf';
    a.download = 'Sajan_Bisht_Resume.pdf';
    a.click();
    setOpen(false);
  };

  const commands: Command[] = [
    { id: 'resume', label: 'Download Resume', icon: FileDown, action: downloadResume, shortcut: 'D' },
    { id: 'projects', label: 'View Projects', icon: FolderGit2, action: () => scrollTo('projects'), shortcut: 'P' },
    { id: 'github', label: 'Open GitHub', icon: Github, action: () => { window.open('https://github.com/SajanBisht', '_blank'); setOpen(false); }, shortcut: 'G' },
    { id: 'cp', label: 'View Codeforces', icon: Terminal, action: () => { window.open('https://codeforces.com/profile/Sajan_Bisht', '_blank'); setOpen(false); }, shortcut: 'C' },
    { id: 'leetcode', label: 'View LeetCode', icon: Trophy, action: () => { window.open('https://leetcode.com/u/Sajan_Bisht/', '_blank'); setOpen(false); }, shortcut: 'L' },
    { id: 'contact', label: 'Contact', icon: Mail, action: () => scrollTo('contact'), shortcut: 'M' },
  ];

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-start justify-center pt-[15vh] sm:pt-[20vh] p-4 backdrop-blur-sm bg-black/40"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.95, y: -10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: -10 }}
            className="glass rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border/50">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                autoFocus
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
              />
              <kbd className="text-[10px] px-2 py-1 rounded bg-muted text-muted-foreground">ESC</kbd>
            </div>
            <div className="p-2 max-h-64 overflow-y-auto">
              {commands.map((c) => (
                <button
                  key={c.id}
                  onClick={c.action}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sky-500/10 transition-colors text-left group"
                >
                  <c.icon className="w-4 h-4 text-muted-foreground group-hover:text-sky-400 transition-colors" />
                  <span className="text-sm flex-1">{c.label}</span>
                  {c.shortcut && (
                    <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{c.shortcut}</kbd>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
