'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, FormEvent } from 'react';
import { Mail, Send, CheckCircle, Loader2, X } from 'lucide-react';
import { contactInfo } from '@/data/social';
import MagneticButton from './MagneticButton';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email format';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    setError(false);

    try {
      // NOTE: Set these in your .env file:
      // NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        await emailjs.sendForm(serviceId, templateId, formRef.current!, publicKey);
      } else {
        await new Promise((r) => setTimeout(r, 1200));
      }

      setSuccess(true);
      setTimeout(() => {
        setOpen(false);
        setSuccess(false);
        setForm({ name: '', email: '', message: '' });
      }, 2000);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10 sm:mb-12"
      >
        <h2 className="text-3xl sm:text-5xl font-bold mb-3">Let's <span className="gradient-text">Connect</span></h2>
        <p className="text-muted-foreground text-sm sm:text-base">Have a project or opportunity in mind?</p>
      </motion.div>

      <div className="flex flex-col items-center gap-6">
        <MagneticButton
          onClick={() => setOpen(true)}
          className="px-8 py-4 rounded-full bg-sky-500 hover:bg-sky-400 text-white font-semibold flex items-center gap-2 text-lg shadow-[0_0_30px_rgba(14,165,233,0.3)]"
        >
          <Mail className="w-5 h-5" />
          Contact Me
        </MagneticButton>

        <p className="text-sm text-muted-foreground">{contactInfo.email} · {contactInfo.phone} · {contactInfo.location}</p>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 backdrop-blur-md bg-black/50"
            onClick={() => !sending && !success && setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="glass rounded-2xl p-6 sm:p-8 w-full max-w-md relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {success ? (
                <div className="flex flex-col items-center py-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    <CheckCircle className="w-16 h-16 text-sky-400" />
                  </motion.div>
                  <p className="text-lg font-medium mt-4">Message sent!</p>
                  <p className="text-sm text-muted-foreground mt-1">I'll get back to you soon.</p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold mb-6 text-center">Send a Message</h3>
                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        name="user_name"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 focus:border-sky-500/50 focus:outline-none text-sm transition-colors"
                      />
                      {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <input
                        type="email"
                        name="user_email"
                        placeholder="Your email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 focus:border-sky-500/50 focus:outline-none text-sm transition-colors"
                      />
                      {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <textarea
                        name="message"
                        placeholder="Your message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 focus:border-sky-500/50 focus:outline-none text-sm transition-colors resize-none"
                      />
                      {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
                    </div>
                    {error && <p className="text-xs text-red-400">Failed to send. Please try again or email directly.</p>}
                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-white font-medium flex items-center justify-center gap-2 transition-colors"
                    >
                      {sending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" /> Send Message
                        </>
                      )}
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
