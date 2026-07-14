'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Download, FileText, Eye, X } from 'lucide-react';
import MagneticButton from './MagneticButton';

const resumePath = '/assets/resume/Sajan_Bisht_Resume.pdf';

export default function Resume() {
  const [previewOpen, setPreviewOpen] = useState(false);

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = resumePath;
    a.download = 'Sajan_Bisht_Resume.pdf';
    a.click();
  };

  return (
    <section id="resume" className="py-16 sm:py-20 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-5xl font-bold mb-3">My <span className="gradient-text">Resume</span></h2>
          <p className="text-muted-foreground text-sm">Download or preview my latest resume</p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 hover:glow-border transition-all"
        >
          <div className="w-16 h-16 rounded-2xl bg-sky-500/10 flex items-center justify-center border border-sky-500/20 shrink-0">
            <FileText className="w-8 h-8 text-sky-400" />
          </div>

          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-bold text-lg">Sajan_Bisht_Resume.pdf</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Last updated: July 2026 · PDF · ~232 KB
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setPreviewOpen(true)}
              className="px-4 py-3 rounded-xl glass hover:glow-border font-medium flex items-center gap-2 transition-all text-sm"
            >
              <Eye className="w-4 h-4" />
              Preview
            </button>
            <MagneticButton
              onClick={handleDownload}
              className="px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-medium flex items-center gap-2 transition-colors text-sm"
            >
              <Download className="w-4 h-4" />
              Download
            </MagneticButton>
          </div>
        </motion.div>
      </motion.div>

      {/* Preview modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 backdrop-blur-md bg-black/60"
            onClick={() => setPreviewOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="glass rounded-2xl w-full max-w-4xl h-[85vh] overflow-hidden relative flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-border/30">
                <h3 className="font-bold text-lg">Resume Preview</h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleDownload}
                    className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-sm font-medium flex items-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                  <button
                    onClick={() => setPreviewOpen(false)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    aria-label="Close preview"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-hidden bg-white">
                <iframe
                  src={resumePath}
                  className="w-full h-full border-0"
                  title="Resume Preview"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
