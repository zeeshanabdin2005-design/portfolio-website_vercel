import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal, SectionHeader } from './ui/MotionPrimitives';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

const hasEmailJsConfig = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { personal, contact } = portfolioData;
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'fallback' | 'error'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleFieldChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== 'idle') {
      setStatus('idle');
      setFeedbackMsg('');
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Hi Zeeshan,\n\n${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`
    );
    return `mailto:${personal.socials.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Silent honeypot check for automated spam bots
    if (values.honeypot.trim() !== '') {
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedbackMsg('Please review the highlighted fields before sending.');
      return;
    }

    if (!hasEmailJsConfig) {
      window.location.href = buildMailtoHref();
      setStatus('fallback');
      setFeedbackMsg(
        'No EmailJS credentials configured — opened your default email client with a pre-filled draft.'
      );
      return;
    }

    setStatus('loading');
    setFeedbackMsg('');

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            from_name: values.name.trim(),
            from_email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
            to_email: personal.socials.email,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`EmailJS returned status ${response.status}`);
      }

      setStatus('success');
      setFeedbackMsg('Message sent successfully. Thank you for reaching out!');
      setValues({ name: '', email: '', subject: '', message: '', honeypot: '' });
    } catch {
      setStatus('error');
      setFeedbackMsg(
        `Could not reach the email service right now. You can send directly to ${personal.socials.email}.`
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.socials.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="07 / Contact"
          title={`${contact.headingLines[0]} ${contact.headingLines[1]}`}
          description={contact.description}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Links */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Direct Email
                </span>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${personal.socials.email}`}
                    className="inline-flex items-center gap-2 truncate font-display text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-readable)] sm:text-lg"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-readable)]" />
                    <span className="truncate">{personal.socials.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--accent-readable)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-readable)]">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                      LinkedIn
                    </p>
                    <p className="font-mono text-xs text-[var(--text-secondary)]">
                      /in/zeeshan-abdin-893649373
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-readable)]" />
              </a>
            </Reveal>

            <Reveal delay={0.1}>
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--border-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-readable)]">
                    <Github className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                      GitHub
                    </p>
                    <p className="font-mono text-xs text-[var(--text-secondary)]">
                      @zeeshanabdin2005-design
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-readable)]" />
              </a>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                {hasEmailJsConfig
                  ? 'Direct form delivery is active via EmailJS.'
                  : contact.emailJsConfigNote}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Validated Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 sm:p-8"
            >
              {/* Honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company_website">Company Website</label>
                <input
                  id="company_website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.honeypot}
                  onChange={(e) => handleFieldChange('honeypot', e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Name <span className="text-[var(--accent-readable)]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email <span className="text-[var(--accent-readable)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Subject <span className="text-[var(--accent-readable)]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Internship opportunity, collaboration, or project discussion"
                  className="mt-2 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Message <span className="text-[var(--accent-readable)]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me a bit about what you'd like to build or discuss..."
                  className="mt-2 w-full resize-y rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Banner */}
              {feedbackMsg && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                    status === 'error'
                      ? 'border-red-500/40 bg-red-500/10 text-red-300'
                      : 'border-[var(--accent)]/40 bg-[var(--accent-muted)] text-[var(--text-primary)]'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-readable)]" />
                  )}
                  <span>{feedbackMsg}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-text-on)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>{hasEmailJsConfig ? 'Send Message' : 'Open Email Draft'}</span>
                    </>
                  )}
                </button>

                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  Response via email · Zero tracking
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
