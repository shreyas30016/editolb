import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Instagram,
  Loader2,
  Mail,
  MapPin,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/siteContent';

interface FormState {
  name: string;
  email: string;
  company: string;
  details: string;
  botcheck: boolean;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  company: '',
  details: '',
  botcheck: false,
};

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const accessKey = (
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined
  )?.trim();

  const formattedBody = `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\n\nProject Details:\n${form.details}`;

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${form.company}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.company.trim() ||
      !form.details.trim()
    ) {
      return;
    }

    // Silently ignore automated bot submissions
    if (form.botcheck) {
      setStatus('success');
      return;
    }

    if (!accessKey) {
      setStatus('error');
      setErrorMessage(
        'Form delivery key is not configured yet. Please send via email or copy your brief below.'
      );
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Project Inquiry — ${form.company} (${form.name})`,
          from_name: 'EditoLabs Website',
          replyto: form.email.trim(),
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          message: form.details.trim(),
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMessage(
          data.message ||
            'Could not deliver your inquiry right now. You can send via email or copy your brief below.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Network error while sending. You can open your email app or copy your brief below.'
      );
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${CONTACT_INFO.email}\n\n${formattedBody}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setErrorMessage('');
    setCopied(false);
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="border-t border-white/[0.05] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="text-[11px] font-semibold tracking-[0.14em] text-amber-400/90 uppercase">
              Get in Touch
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Start a conversation
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Email us directly at{' '}
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="font-medium text-orange-400 underline decoration-orange-400/40 underline-offset-4 transition-colors hover:text-orange-300"
            >
              {CONTACT_INFO.email}
            </a>{' '}
            or send a project brief below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Form Card */}
          <div className="contact-form-surface rounded-2xl p-6 sm:p-8 lg:col-span-7">
            {status === 'success' ? (
              <div className="flex h-full flex-col justify-between py-4">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-bold text-white">
                    Inquiry received
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400">
                    Thanks, <span className="text-zinc-200">{form.name}</span>.
                    Your project details were sent to{' '}
                    <span className="text-zinc-200">{CONTACT_INFO.email}</span>
                    . We reply within 24 hours.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                  >
                    Send another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot anti-spam field */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={form.botcheck}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      botcheck: e.target.checked,
                    }))
                  }
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase"
                    >
                      Name <span className="text-orange-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-orange-500/60 focus:bg-white/[0.06] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase"
                    >
                      Work Email <span className="text-orange-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-orange-500/60 focus:bg-white/[0.06] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="mb-2 block text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase"
                  >
                    Company <span className="text-orange-400">*</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    required
                    value={form.company}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, company: e.target.value }))
                    }
                    placeholder="Company or team name"
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 transition-colors focus:border-orange-500/60 focus:bg-white/[0.06] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="mb-2 block text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase"
                  >
                    What are you looking to build?{' '}
                    <span className="text-orange-400">*</span>
                  </label>
                  <textarea
                    id="contact-details"
                    name="message"
                    rows={4}
                    required
                    value={form.details}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, details: e.target.value }))
                    }
                    placeholder="Share a quick summary of what you're building, target launch window, or links to existing specs..."
                    className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-3 text-sm leading-relaxed text-white placeholder-zinc-500 transition-colors focus:border-orange-500/60 focus:bg-white/[0.06] focus:outline-none"
                  />
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-xl border border-orange-500/30 bg-orange-500/10 p-4 text-xs leading-relaxed text-zinc-200"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                      <div>
                        <p>{errorMessage}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-2.5">
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center rounded-full bg-orange-500 px-3.5 py-1.5 text-xs font-semibold text-neutral-950 transition-colors hover:bg-orange-400"
                          >
                            Open in email client
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyBrief}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-white/30"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-400" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Copy brief</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-brand-gradient inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-neutral-950 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send project inquiry</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Direct Info Card */}
          <aside className="card-obsidian flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
                Direct Contact
              </span>
              <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-white">
                Talk directly with the builders
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
                No sales reps or middle layers. Your message goes straight to
                our engineering team.
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-orange-500/25 bg-orange-500/10 text-orange-400">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <div className="text-[10px] font-semibold tracking-[0.12em] text-zinc-500 uppercase">
                      Email
                    </div>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="mt-0.5 block text-sm font-semibold text-white transition-colors hover:text-orange-400"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-orange-400/25 bg-orange-500/10 text-orange-300">
                    <Instagram className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <div className="text-[10px] font-semibold tracking-[0.12em] text-zinc-500 uppercase">
                      Instagram
                    </div>
                    <a
                      href={CONTACT_INFO.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-sm font-semibold text-white transition-colors hover:text-orange-400"
                    >
                      {CONTACT_INFO.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10 text-amber-400">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <div className="text-[10px] font-semibold tracking-[0.12em] text-zinc-500 uppercase">
                      Studio Location
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-white">
                      {CONTACT_INFO.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300">
                    <Clock className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <div className="text-[10px] font-semibold tracking-[0.12em] text-zinc-500 uppercase">
                      Response Window
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-white">
                      {CONTACT_INFO.responseWindow}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-medium text-zinc-300">
                {CONTACT_INFO.availability}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
