'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Mail, Send, CircleCheck as CheckCircle, Loader as Loader2, X } from 'lucide-react';
import { contactInfo } from '@/data/social';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email format';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true); setError(false);
    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
      if (serviceId && templateId && publicKey) {
        await emailjs.send(serviceId, templateId, {
          from_name: form.name, from_email: form.email, message: form.message,
        }, publicKey);
      } else {
        await new Promise((r) => setTimeout(r, 1200));
      }
      setSuccess(true);
      setTimeout(() => { setOpen(false); setSuccess(false); setForm({ name: '', email: '', message: '' }); }, 2000);
    } catch { setError(true); } finally { setSending(false); }
  };

  return (
    <section id="contact" className="py-32 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-3xl mx-auto text-center"
      >
        <div className="flex items-center justify-center gap-6 mb-6">
          <div className="h-px w-16 bg-[var(--border-medium)]" />
          <p className="section-label">07 — Contact</p>
          <div className="h-px w-16 bg-[var(--border-medium)]" />
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">Let's Connect</h2>
        <p className="text-lg text-[var(--text-secondary)] mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Have a project or opportunity in mind? I'm always open to discussing new work and exploring how I can contribute.
        </p>

        <button
          onClick={() => setOpen(true)}
          className="btn-primary px-8 py-3.5 rounded-lg text-base font-semibold inline-flex items-center gap-3"
        >
          <Mail className="w-5 h-5" /> Contact Me
        </button>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-12 text-sm text-[var(--text-secondary)]">
          <span className="font-medium">{contactInfo.email}</span>
          <span className="hidden sm:inline text-[var(--text-tertiary)]">·</span>
          <span className="font-medium">{contactInfo.phone}</span>
          <span className="hidden sm:inline text-[var(--text-tertiary)]">·</span>
          <span className="font-medium">{contactInfo.location}</span>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            onClick={() => !sending && !success && setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="card-surface rounded-2xl w-full max-w-md p-8 relative shadow-premium-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-5 right-5 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface)] w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-300"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {success ? (
                <div className="flex flex-col items-center py-12">
                  <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
                    <CheckCircle className="w-16 h-16 text-emerald-400" strokeWidth={1.5} />
                  </motion.div>
                  <p className="text-xl font-bold mt-6 text-[var(--text-primary)]">Message sent!</p>
                  <p className="text-sm text-[var(--text-secondary)] mt-2 font-light">I'll get back to you soon.</p>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold mb-8 text-[var(--text-primary)]">Send a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <input
                        type="text"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-[var(--surface-secondary)] border-2 border-[var(--border-subtle)] focus:border-[var(--border-strong)] focus:outline-none text-base text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-all duration-300"
                      />
                      {errors.name && <p className="text-sm text-red-400 mt-2 font-medium">{errors.name}</p>}
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Your email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-[var(--surface-secondary)] border-2 border-[var(--border-subtle)] focus:border-[var(--border-strong)] focus:outline-none text-base text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-all duration-300"
                      />
                      {errors.email && <p className="text-sm text-red-400 mt-2 font-medium">{errors.email}</p>}
                    </div>
                    <div>
                      <textarea
                        placeholder="Your message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg bg-[var(--surface-secondary)] border-2 border-[var(--border-subtle)] focus:border-[var(--border-strong)] focus:outline-none text-base text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-all duration-300 resize-none"
                      />
                      {errors.message && <p className="text-sm text-red-400 mt-2 font-medium">{errors.message}</p>}
                    </div>
                    {error && <p className="text-sm text-red-400 font-medium">Failed to send. Please try again or email directly.</p>}
                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-primary w-full py-3.5 rounded-lg text-base font-semibold flex items-center justify-center gap-2 disabled:opacity-50 mt-6"
                    >
                      {sending ? <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</> : <><Send className="w-5 h-5" /> Send Message</>}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
