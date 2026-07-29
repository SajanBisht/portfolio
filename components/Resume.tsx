'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Download, FileText, Eye, X } from 'lucide-react';

const resumePath = '/assets/resume/sajan_bisht_reume_89.pdf';

export default function Resume() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = resumePath; a.download = 'sajan_bisht_reume_89.pdf'; a.click();
  };

  return (
    <section id="resume" className="py-24 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-2xl mx-auto"
      >
        <div className="text-center mb-10">
          <p className="section-label mb-3">08 — Resume</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">My Resume</h2>
          <p className="text-[14px] text-[var(--text-secondary)]">Download or preview my latest resume</p>
        </div>

        <div className="card-surface card-hover rounded-xl p-6 flex flex-col sm:flex-row items-center gap-5">
          <div className="w-12 h-12 rounded-lg border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-[var(--text-secondary)]" strokeWidth={1.5} />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-semibold text-[15px] text-[var(--text-primary)]">sajan_bisht_reume_89.pdf</h3>
            <p className="text-[12px] text-[var(--text-tertiary)] mt-0.5">Last updated: July 2026 · PDF · ~186 KB</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPreviewOpen(true)}
              className="btn-outline px-4 py-2.5 rounded-md text-[13px] font-medium flex items-center gap-2"
            >
              <Eye className="w-3.5 h-3.5" /> Preview
            </button>
            <button
              onClick={handleDownload}
              className="btn-primary px-4 py-2.5 rounded-md text-[13px] font-medium flex items-center gap-2"
            >
              <Download className="w-3.5 h-3.5" /> Download
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setPreviewOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="card-surface rounded-xl w-full max-w-4xl h-[85vh] overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-[var(--border-subtle)]">
                <h3 className="font-semibold text-[15px] text-[var(--text-primary)]">Resume Preview</h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleDownload}
                    className="btn-primary px-3 py-1.5 rounded-md text-[12px] font-medium flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                  <button
                    onClick={() => setPreviewOpen(false)}
                    className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
                    aria-label="Close"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-hidden bg-white">
                <iframe src={resumePath} className="w-full h-full border-0" title="Resume Preview" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
