'use client';

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  Phone,
  User,
  MessageSquare,
  Building2,
  AlertCircle,
  FileText,
  Copy,
  Check,
  Tag,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { contact } from './data';
import { supabase } from '@/lib/supabase';
import { toast } from '@/hooks/use-toast';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [phoneCopied, setPhoneCopied] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) return;
    if (honeypot) return; // spam bot filled the hidden field

    // Basic email format check
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!emailOk) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
      return;
    }

    setStatus('submitting');
    try {
      // 1. Persist to database
      const { error: dbError } = await supabase.from('contact_messages').insert({
        name: form.name,
        email: form.email,
        message: `Subject: ${form.subject}\n\n${form.message}`,
      });
      if (dbError) throw dbError;

      // 2. Send email via edge function
      try {
        const fnUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/send-contact-email`;
        await fetch(fnUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify(form),
        });
      } catch {
        // Email may fail if Resend isn't configured; the DB insert still succeeded
        console.warn('Email send failed, but message was stored in database.');
      }

      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3500);
    } catch (err) {
      console.error('Contact form error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const handlePhoneClick = (e: React.MouseEvent) => {
    // On mobile, let the tel: link work naturally. On desktop, copy to clipboard.
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    if (!isMobile) {
      e.preventDefault();
      navigator.clipboard.writeText(contact.mobileDisplay).then(() => {
        setPhoneCopied(true);
        toast({ title: 'Phone number copied successfully.' });
        setTimeout(() => setPhoneCopied(false), 2000);
      });
    }
  };

  const openResume = () => {
    window.dispatchEvent(new CustomEvent('open-resume'));
  };

  return (
    <section id="contact" className="relative px-6 pt-32 pb-24 sm:px-10 sm:pt-40 sm:pb-32 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build"
          highlight="together"
          description="Have a project, opportunity, or just want to say hi? I'd love to hear from you."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left: info + socials */}
          <Reveal direction="right">
            <div className="glass glow-border relative h-full overflow-hidden rounded-3xl p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-500/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />

              <div className="relative">
                <h3 className="font-display text-2xl font-bold text-white">
                  Get in touch
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  Whether you have an idea to discuss, a role to fill, or want to
                  collaborate on a project — my inbox is always open.
                </p>

                <div className="mt-8 space-y-3">
                  {/* Email */}
                  <a
                    href={`mailto:${contact.email}?subject=Portfolio Contact`}
                    className="glass glass-hover flex items-center gap-4 rounded-2xl p-4 transition hover:scale-[1.02]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/30 to-teal-500/10 text-emerald-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wide text-white/40">Email</div>
                      <div className="text-sm font-medium text-white/85">{contact.email}</div>
                    </div>
                  </a>

                  {/* Phone — copies on desktop, calls on mobile */}
                  <a
                    href={`tel:${contact.mobile}`}
                    onClick={handlePhoneClick}
                    className="glass glass-hover flex items-center gap-4 rounded-2xl p-4 transition hover:scale-[1.02]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/30 to-sky-500/10 text-cyan-300">
                      {phoneCopied ? <Check className="h-5 w-5" /> : <Phone className="h-5 w-5" />}
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wide text-white/40">
                        {phoneCopied ? 'Copied!' : 'Phone'}
                      </div>
                      <div className="text-sm font-medium text-white/85">
                        {contact.mobileDisplay}
                      </div>
                    </div>
                  </a>

                  {/* GitHub */}
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass glass-hover flex items-center gap-4 rounded-2xl p-4 transition hover:scale-[1.02]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/30 to-green-500/10 text-emerald-300">
                      <Github className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wide text-white/40">GitHub</div>
                      <div className="text-sm font-medium text-white/85">{contact.githubLabel}</div>
                    </div>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass glass-hover flex items-center gap-4 rounded-2xl p-4 transition hover:scale-[1.02]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/30 to-cyan-500/10 text-cyan-300">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wide text-white/40">LinkedIn</div>
                      <div className="text-sm font-medium text-white/85">{contact.linkedinLabel}</div>
                    </div>
                  </a>

                  {/* Resume */}
                  <button
                    onClick={openResume}
                    className="glass glass-hover flex w-full items-center gap-4 rounded-2xl p-4 text-left transition hover:scale-[1.02]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/30 to-orange-500/10 text-amber-300">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wide text-white/40">Resume</div>
                      <div className="text-sm font-medium text-white/85">Preview &amp; Download</div>
                    </div>
                  </button>

                  {/* Education */}
                  <div className="glass flex items-center gap-4 rounded-2xl p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/30 to-cyan-500/10 text-teal-300">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wide text-white/40">Education</div>
                      <div className="text-sm font-medium text-white/85">
                        {contact.college} · {contact.duration}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="mb-3 font-mono text-xs uppercase tracking-widest text-white/35">Follow</div>
                  <div className="flex gap-3">
                    {[
                      { Icon: Github, href: contact.github, label: 'GitHub', external: true },
                      { Icon: Linkedin, href: contact.linkedin, label: 'LinkedIn', external: true },
                      { Icon: Mail, href: `mailto:${contact.email}?subject=Portfolio Contact`, label: 'Email', external: false },
                      { Icon: FileText, href: '#', label: 'Resume', external: false, action: openResume },
                    ].map(({ Icon, href, label, external, action }) => (
                      <a
                        key={label}
                        href={href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        aria-label={label}
                        onClick={(e) => {
                          if (action) {
                            e.preventDefault();
                            action();
                          }
                        }}
                        className="glass glass-hover flex h-12 w-12 items-center justify-center rounded-2xl text-emerald-300/70 transition hover:scale-110 hover:text-emerald-300"
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal direction="left" delay={0.1}>
            <form
              onSubmit={onSubmit}
              className="glass glow-border relative overflow-hidden rounded-3xl p-8"
            >
              <div className="pointer-events-none absolute -right-20 top-1/3 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />

              {/* Honeypot — hidden from real users, visible to bots */}
              <input
                type="text"
                name="company"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
                aria-hidden="true"
              />

              <div className="relative space-y-5">
                <Field
                  id="name"
                  label="Full Name"
                  Icon={User}
                  value={form.name}
                  onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                  placeholder="Your name"
                />
                <Field
                  id="email"
                  label="Email Address"
                  type="email"
                  Icon={Mail}
                  value={form.email}
                  onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                  placeholder="you@example.com"
                />
                <Field
                  id="subject"
                  label="Subject"
                  Icon={Tag}
                  value={form.subject}
                  onChange={(v) => setForm((f) => ({ ...f, subject: v }))}
                  placeholder="What's this about?"
                />

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-white/70">
                    Message
                  </label>
                  <div className="glass relative rounded-2xl">
                    <MessageSquare className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-white/30" />
                    <textarea
                      id="message"
                      required
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      rows={5}
                      placeholder="Tell me about your project or just say hi..."
                      className="w-full resize-none rounded-2xl bg-transparent px-4 py-3 pl-11 text-sm text-white placeholder:text-white/30 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting' || status === 'success'}
                  className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-emerald-500/25 transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {status === 'success' ? (
                      <motion.span
                        key="success"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Message sent!
                      </motion.span>
                    ) : status === 'error' ? (
                      <motion.span
                        key="error"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="flex items-center gap-2"
                      >
                        <AlertCircle className="h-4 w-4" />
                        Failed — try again
                      </motion.span>
                    ) : status === 'submitting' ? (
                      <motion.span
                        key="submitting"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Sending...
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        Send Message
                        <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  id: string;
  label: string;
  Icon: typeof User;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}

function Field({ id, label, Icon, value, onChange, placeholder, type = 'text' }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-white/70">
        {label}
      </label>
      <div className="glass relative rounded-2xl">
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
        <input
          id={id}
          type={type}
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl bg-transparent px-4 py-3 pl-11 text-sm text-white placeholder:text-white/30 focus:outline-none"
        />
      </div>
    </div>
  );
}
