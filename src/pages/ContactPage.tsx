import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
} from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

const PROJECT_TYPES = ['Website', 'Web App', 'AI Software', 'Not sure yet'];
const BUDGET_OPTIONS = ['₹15k – ₹35k', '₹35k – ₹75k', '₹75k+', 'Not sure yet'];
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

interface ContactPageProps {
  initialType?: string;
  initialBudget?: string;
}

export function ContactPage({ initialType, initialBudget }: ContactPageProps) {
  const [projectType, setProjectType] = useState(
    initialType && PROJECT_TYPES.includes(initialType)
      ? initialType
      : PROJECT_TYPES[0]
  );
  const [budget, setBudget] = useState(
    initialBudget && BUDGET_OPTIONS.includes(initialBudget)
      ? initialBudget
      : BUDGET_OPTIONS[0]
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [brief, setBrief] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialType && PROJECT_TYPES.includes(initialType)) {
      setProjectType(initialType);
    }
    if (initialBudget && BUDGET_OPTIONS.includes(initialBudget)) {
      setBudget(initialBudget);
    }
  }, [initialType, initialBudget]);

  const accessKey = (
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined
  )?.trim();

  const formattedBody = `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nProject Type: ${projectType}\nEstimated Budget: ${budget}\n\nProject Brief:\n${brief}`;

  const mailtoHref = `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
    `Project Inquiry (${projectType}) — ${company || name}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !company.trim() || !brief.trim()) {
      return;
    }

    if (botcheck) {
      setStatus('success');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    // 1. In production (Vercel), try direct Zoho SMTP (/api/contact) first
    if (import.meta.env.PROD) {
      try {
        const apiRes = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            company: company.trim(),
            projectType,
            budget,
            message: brief.trim(),
            botcheck,
          }),
        });

        if (apiRes.ok) {
          setStatus('success');
          return;
        }
        // If 501 (Zoho SMTP env not configured yet) or 404, fall back to Web3Forms below
      } catch {
        // Fall through to Web3Forms
      }
    }

    if (!accessKey) {
      setStatus('error');
      setErrorMessage(
        'Instant web submission is currently unavailable. Click below to open your brief in your email client or copy it in one click.'
      );
      return;
    }

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New ${projectType} Inquiry — ${company.trim()} (${name.trim()})`,
          from_name: 'EditoLabs Website',
          replyto: email.trim(),
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          project_type: projectType,
          estimated_budget_inr: budget,
          message: brief.trim(),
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
            'Could not deliver your inquiry right now. Send via email client or copy your brief below.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Network error while sending. Open your email client or copy your brief below.'
      );
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${STUDIO_CONTACT.email}\n\n${formattedBody}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setErrorMessage('');
    setCopied(false);
    setName('');
    setEmail('');
    setCompany('');
    setBrief('');
  };

  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="solar-aurora-contact pointer-events-none absolute inset-0"
      />

      <section className="relative mx-auto max-w-7xl px-5 pt-14 pb-24 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0e0e10]/80 px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="font-mono-code text-[11px] font-medium text-white/90">
                  {STUDIO_CONTACT.responseWindow}
                </span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Tell us what you&apos;re building.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#a8a8b0]">
                No sales reps or middle layers. Your brief goes straight to the
                engineers who will architect and build your product. Prefer a
                quick 20-minute call? Share your preferred time window in the
                brief.
              </p>

              <div className="mt-9 space-y-5 border-t border-white/10 pt-8">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#ffb800]/30 bg-[#ffb800]/10 text-[#ffb800]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono-code text-[11px] tracking-[0.12em] text-[#a8a8b0] uppercase">
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${STUDIO_CONTACT.email}`}
                      className="font-mono-code mt-0.5 block text-sm font-semibold text-[#ffb800] transition-colors hover:text-[#fff3c4]"
                    >
                      {STUDIO_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0e0e10] text-[#ffb800]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </span>
                  <div>
                    <div className="font-mono-code text-[11px] tracking-[0.12em] text-[#a8a8b0] uppercase">
                      Instagram
                    </div>
                    <a
                      href={STUDIO_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-code mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-white transition-colors hover:text-[#ffb800]"
                    >
                      <span>{STUDIO_CONTACT.instagramHandle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#ffb800]" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0e0e10] text-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono-code text-[11px] tracking-[0.12em] text-[#a8a8b0] uppercase">
                      Studio Location
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-white">
                      {STUDIO_CONTACT.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0e0e10] text-white">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono-code text-[11px] tracking-[0.12em] text-[#a8a8b0] uppercase">
                      Availability
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-white">
                      {STUDIO_CONTACT.availability}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="rounded-3xl border border-white/10 bg-[#0e0e10]/90 p-6 backdrop-blur-xl sm:p-8 lg:col-span-7">
            {status === 'success' ? (
              <div className="py-8">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-white">
                  Project brief received
                </h2>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#a8a8b0]">
                  Thanks, <span className="text-white">{name}</span>. Your{' '}
                  <span className="text-white">{projectType}</span> brief (
                  {budget}) was delivered to{' '}
                  <span className="text-[#ffb800]">{STUDIO_CONTACT.email}</span>
                  . We reply within 24 hours.
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 cursor-pointer rounded-full border border-white/15 bg-[#161619] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/30"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                {/* Pill Group 1: What are we building? */}
                <div>
                  <span className="font-mono-code mb-2.5 block text-[11px] font-medium tracking-[0.12em] text-[#a8a8b0] uppercase">
                    What are we building? <span className="text-[#ff5500]">*</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = type === projectType;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setProjectType(type)}
                          className={`btn-press cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold ${
                            active
                              ? 'border-[#ffb800] bg-gradient-to-r from-[#ffb800] to-[#ff5500] text-[#050505]'
                              : 'border-white/10 bg-[#050505]/70 text-[#a8a8b0] hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pill Group 2: Estimated budget (INR) */}
                <div>
                  <span className="font-mono-code mb-2.5 block text-[11px] font-medium tracking-[0.12em] text-[#a8a8b0] uppercase">
                    Estimated budget (INR){' '}
                    <span className="text-[#ff5500]">*</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {BUDGET_OPTIONS.map((opt) => {
                      const active = opt === budget;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setBudget(opt)}
                          className={`btn-press cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold ${
                            active
                              ? 'border-[#ffb800] bg-gradient-to-r from-[#ffb800] to-[#ff5500] text-[#050505]'
                              : 'border-white/10 bg-[#050505]/70 text-[#a8a8b0] hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Inputs */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono-code mb-2 block text-[11px] font-medium tracking-[0.12em] text-[#a8a8b0] uppercase"
                    >
                      Name <span className="text-[#ff5500]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-white/10 bg-[#050505]/80 px-3.5 py-2.5 text-sm text-white placeholder-white/35 transition-colors focus:border-[#ffb800] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-code mb-2 block text-[11px] font-medium tracking-[0.12em] text-[#a8a8b0] uppercase"
                    >
                      Work Email <span className="text-[#ff5500]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      enterKeyHint="next"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-white/10 bg-[#050505]/80 px-3.5 py-2.5 text-sm text-white placeholder-white/35 transition-colors focus:border-[#ffb800] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="font-mono-code mb-2 block text-[11px] font-medium tracking-[0.12em] text-[#a8a8b0] uppercase"
                  >
                    Company <span className="text-[#ff5500]">*</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    required
                    autoComplete="organization"
                    enterKeyHint="next"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or team name"
                    className="w-full rounded-xl border border-white/10 bg-[#050505]/80 px-3.5 py-2.5 text-sm text-white placeholder-white/35 transition-colors focus:border-[#ffb800] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="font-mono-code mb-2 block text-[11px] font-medium tracking-[0.12em] text-[#a8a8b0] uppercase"
                  >
                    Project Brief <span className="text-[#ff5500]">*</span>
                  </label>
                  <textarea
                    id="contact-brief"
                    name="message"
                    rows={4}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share a quick summary of what you're building, target launch window, or links to existing specs..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#050505]/80 px-3.5 py-3 text-sm leading-relaxed text-white placeholder-white/35 transition-colors focus:border-[#ffb800] focus:outline-none"
                  />
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#ff5500]/40 bg-[#ff5500]/10 p-4 text-xs leading-relaxed text-white"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ffb800]" />
                      <div>
                        <p>{errorMessage}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-2.5">
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center rounded-full bg-[#ffb800] px-3.5 py-1.5 text-xs font-semibold text-[#050505] hover:bg-[#fff3c4]"
                          >
                            Open in email client
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyBrief}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white hover:border-white/30"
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

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-brand-gradient inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending project brief...</span>
                    </>
                  ) : (
                    <>
                      <span>Send project brief</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
