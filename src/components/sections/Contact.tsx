import { useState } from 'react';
import emailjs from '@emailjs/browser';
import SectionLabel from '../ui/SectionLabel';
import Button from '../ui/Button';
import type { InfoItem, SocialLink } from '../../types';

// ── EmailJS config ─────────────────────────────────────────
// 1. Sign up free at https://www.emailjs.com
// 2. Create a Service (Gmail → path.nizam@gmail.com) → copy Service ID
// 3. Create an Email Template → copy Template ID
//    Template variables used: {{from_name}}, {{from_email}}, {{message}}
// 4. Go to Account → Public Key → copy it
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // e.g. 'template_xyz456'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // e.g. 'user_XXXXXXXXXXXX'

/* ── Data ─────────────────────────────────────────────── */

const INFO_ITEMS: InfoItem[] = [
  {
    label: 'Location',
    value: 'N. Road, Bistupur, Jamshedpur, Jharkhand',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '079922 81104',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 12 19.79 19.79 0 0 1 1 3.18 2 2 0 0 1 2.96 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91A16 16 0 0 0 13 15.09l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'path.nizam@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

const SOCIALS: SocialLink[] = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/pathjamshedpur',
    gradient: 'from-pink-500 to-purple-600',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/Nizampath',
    gradient: 'from-blue-600 to-blue-400',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@pathjamshedpur6348',
    gradient: 'from-red-600 to-red-400',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon fill="#080808" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
      </svg>
    ),
  },
];

/* ── Component ─────────────────────────────────────────── */

interface FormState { name: string; email: string; message: string }
const EMPTY: FormState = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name,
          from_email: form.email,
          message:    form.message,
          reply_to:   form.email,
        },
        EMAILJS_PUBLIC_KEY,
      );
      setSent(true);
      setForm(EMPTY);
      setTimeout(() => setSent(false), 6000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setError('Something went wrong. Please email us directly at path.nizam@gmail.com');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 overflow-hidden text-white"
      style={{ background: 'linear-gradient(160deg,#0a0a0a 0%,#111 60%,#1a0505 100%)' }}
    >
      {/* Ambient glows */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(229,9,20,0.16)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute -bottom-24 -right-20 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(229,9,20,0.09)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <SectionLabel>Contact Us</SectionLabel>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05] mb-3">
            Get in <span className="text-[#e50914]">Touch</span>
          </h2>
          <p className="text-[rgba(255,255,255,0.45)] max-w-xs sm:max-w-sm mx-auto text-sm leading-relaxed">
            Have a question, want to collaborate, or just want to say hello?
          </p>
        </div>

        {/* Two-column: info left, form right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

          {/* ── Left: info + socials ── */}
          <div className="space-y-4">
            {/* About blurb */}
            <div className="rounded-2xl p-5 sm:p-6 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] backdrop-blur-md">
              <p className="text-[rgba(255,255,255,0.65)] text-sm leading-relaxed">
                <span className="font-bold text-white">PATH</span> is a leading theatre group based in Jamshedpur, active since{' '}
                <span className="text-[#e50914] font-semibold">1996</span> — performing and competing at national levels.
              </p>
            </div>

            {/* Info cards */}
            {INFO_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-xl px-4 sm:px-5 py-4 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] backdrop-blur-sm hover:border-[rgba(229,9,20,0.4)] transition-colors duration-300 group"
              >
                <span className="shrink-0 p-2.5 rounded-lg bg-[rgba(229,9,20,0.12)] text-[#e50914] group-hover:bg-[#e50914] group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-[rgba(255,255,255,0.38)] text-[0.6rem] uppercase tracking-widest mb-0.5">{item.label}</p>
                  <p className="text-white text-sm font-medium truncate">{item.value}</p>
                </div>
              </div>
            ))}

            {/* Socials */}
            <div>
              <p className="text-[rgba(255,255,255,0.35)] text-[0.6rem] uppercase tracking-widest mb-3">Follow Us</p>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.name}
                    className="flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-[rgba(255,255,255,0.7)] hover:text-white bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] hover:scale-105 transition-all duration-200 no-underline"
                  >
                    <span className={`p-1.5 rounded-lg bg-gradient-to-br ${s.gradient} text-white`}>
                      {s.icon}
                    </span>
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: form ── */}
          <div className="rounded-2xl p-6 sm:p-8 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] backdrop-blur-xl">
            <h3 className="text-base sm:text-lg font-bold mb-6 text-white">Send a Message</h3>

            {sent && (
              <div className="flex items-center gap-2 rounded-xl px-4 py-3 mb-6 text-sm text-[#4ade80] bg-[rgba(34,197,94,0.1)] border border-[rgba(34,197,94,0.28)]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Message sent! We'll get back to you soon.
              </div>
            )}

            {error && (
              <div className="flex items-start gap-2 rounded-xl px-4 py-3 mb-6 text-sm text-[#f87171] bg-[rgba(239,68,68,0.08)] border border-[rgba(239,68,68,0.25)]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0 mt-0.5">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-[rgba(255,255,255,0.45)] text-[0.65rem] uppercase tracking-widest mb-1.5">Your Name</label>
                <input
                  type="text" name="name" required
                  value={form.name} onChange={handleChange}
                  placeholder="e.g. Arjun Sharma"
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-[rgba(255,255,255,0.22)] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] focus:border-[#e50914] focus:outline-none transition-colors duration-200"
                />
              </div>
              {/* Email */}
              <div>
                <label className="block text-[rgba(255,255,255,0.45)] text-[0.65rem] uppercase tracking-widest mb-1.5">Email Address</label>
                <input
                  type="email" name="email" required
                  value={form.email} onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-[rgba(255,255,255,0.22)] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] focus:border-[#e50914] focus:outline-none transition-colors duration-200"
                />
              </div>
              {/* Message */}
              <div>
                <label className="block text-[rgba(255,255,255,0.45)] text-[0.65rem] uppercase tracking-widest mb-1.5">Message</label>
                <textarea
                  name="message" required rows={4}
                  value={form.message} onChange={handleChange}
                  placeholder="What's on your mind?"
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-[rgba(255,255,255,0.22)] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] focus:border-[#e50914] focus:outline-none transition-colors duration-200 resize-none"
                />
              </div>
              {/* Submit */}
              <Button type="submit" variant="primary" fullWidth className={loading ? 'opacity-70 pointer-events-none' : ''}>
                {loading ? (
                  <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                    <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                )}
                {loading ? 'Sending…' : 'Send Message'}
              </Button>
            </form>
          </div>
        </div>

        {/* Footer line */}
        <div className="mt-14 sm:mt-16 pt-6 border-t border-[rgba(255,255,255,0.08)] flex flex-col sm:flex-row items-center justify-center gap-2 text-[rgba(255,255,255,0.22)] text-xs">
          <img src="/logo.png" alt="" className="w-5 h-5 rounded-full opacity-40" aria-hidden />
          <span>© {new Date().getFullYear()} PATH Theatre Group · Jamshedpur · Est. 1996</span>
        </div>
      </div>
    </section>
  );
}
