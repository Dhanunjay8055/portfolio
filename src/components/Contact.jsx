import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Youtube,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { isConfiguredValue, isExternalUrl } from '../utils/links';
import SectionHeading from './SectionHeading';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

export default function Contact() {
  const { personal } = portfolioData;
  const { ref, isVisible } = useReveal();

  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const hasEmail = isConfiguredValue(personal.email);
  const hasLinkedin = isExternalUrl(personal.linkedin);
  const hasYoutube = isExternalUrl(personal.youtube);
  const hasFormspree = isExternalUrl(personal.formspreeEndpoint);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(personal.email);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = personal.email;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatus({
        type: 'error',
        message: `Could not access clipboard. Email: ${personal.email}`,
      });
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please write a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'error', message: 'Please fix the highlighted fields below.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    if (hasFormspree) {
      try {
        const response = await fetch(personal.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          throw new Error('Submission failed');
        }

        setFormData(initialForm);
        setStatus({
          type: 'success',
          message: 'Thanks for reaching out! Your message has been sent.',
        });
      } catch {
        setStatus({
          type: 'error',
          message: 'Unable to send via form endpoint right now. Please use the email address on the left.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Mailto fallback ready when Formspree endpoint is not configured
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );

    if (hasEmail) {
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'success',
        message: 'Opening your default email client with your message pre-filled.',
      });
      setFormData(initialForm);
    } else {
      setStatus({
        type: 'success',
        message:
          'Message validated! Replace [YOUR_EMAIL] or add a Formspree URL in src/data/portfolioData.js to enable direct delivery.',
      });
    }

    setSubmitting(false);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal-section border-t border-zinc-200/70 dark:border-zinc-800/60 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let’s build something together"
          description="Open to full-stack & backend internships, fresher software engineering roles, and technical collaborations."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Card */}
          <div className="glass-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Reach out directly via email or connect on GitHub and LinkedIn.
              </p>

              <div className="mt-6 space-y-4">
                {/* Email Row + Copy Button */}
                <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <Mail className="h-3.5 w-3.5 text-indigo-500" />
                      Email
                    </span>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  {hasEmail ? (
                    <a
                      href={`mailto:${personal.email}`}
                      className="mt-2 block break-all font-mono text-sm font-medium text-zinc-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-emerald-400"
                    >
                      {personal.email}
                    </a>
                  ) : (
                    <p className="mt-2 break-all font-mono text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {personal.email}
                    </p>
                  )}
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
                  <MapPin className="h-4 w-4 shrink-0 text-emerald-500" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {personal.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/80">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Profiles
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-indigo-400/50 dark:hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>

                <a
                  href={hasLinkedin ? personal.linkedin : '#contact'}
                  target={hasLinkedin ? '_blank' : undefined}
                  rel={hasLinkedin ? 'noopener noreferrer' : undefined}
                  title={hasLinkedin ? 'LinkedIn' : 'Update [YOUR_LINKEDIN_URL] in src/data/portfolioData.js'}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-indigo-400/50 dark:hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>

                <a
                  href={hasYoutube ? personal.youtube : '#education'}
                  target={hasYoutube ? '_blank' : undefined}
                  rel={hasYoutube ? 'noopener noreferrer' : undefined}
                  title={hasYoutube ? 'YouTube' : 'Update [YOUR_YOUTUBE_URL] in src/data/portfolioData.js'}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
                >
                  <Youtube className="h-4 w-4" />
                  YouTube
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-600"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-600"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about the role, project, or opportunity..."
                aria-invalid={Boolean(errors.message)}
                className="mt-2 w-full resize-y rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-600"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-500">{errors.message}</p>
              )}
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium ${
                  status.type === 'success'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {hasFormspree ? 'Direct form delivery enabled.' : 'Opens via mailto or Formspree.'}
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
