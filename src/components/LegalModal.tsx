import { useEffect } from 'react';
import { X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [type, onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter w-full max-w-lg rounded-2xl border border-white/10 bg-[#0e0e10] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono-code text-[11px] font-medium tracking-[0.14em] text-[#ffb800] uppercase">
              EditoLabs Legal
            </span>
            <h2
              id="legal-modal-title"
              className="mt-1.5 text-2xl font-bold text-white"
            >
              {isPrivacy ? 'Privacy Policy' : 'Terms of Engagement'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#a8a8b0] transition-colors hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#a8a8b0]">
          {isPrivacy ? (
            <>
              <p>
                Information submitted through our project inquiry form (name,
                work email, company, and project brief) is used strictly to
                evaluate and respond to your inquiry via{' '}
                <span className="text-white">{STUDIO_CONTACT.email}</span>.
              </p>
              <p>
                We do not sell, rent, or share client details or project briefs
                with third-party marketers. To request deletion of an inquiry,
                email{' '}
                <span className="text-[#ffb800]">{STUDIO_CONTACT.email}</span>.
              </p>
            </>
          ) : (
            <>
              <p>
                All custom software engagements are governed by a signed scope
                and milestone agreement outlining deliverables, INR pricing, and
                timelines prior to kickoff.
              </p>
              <p>
                Upon milestone completion and settlement, clients retain 100%
                ownership of custom source code, repositories, and deployed
                cloud assets.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
