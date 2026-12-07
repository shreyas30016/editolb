import { useId } from 'react';

export function Logo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const uid = useId().replace(/:/g, '');
  const iconSize = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';
  const textSize = size === 'sm' ? 'text-[17px]' : 'text-[19px]';

  const topArmId = `${uid}-top-arm`;
  const topWingId = `${uid}-top-wing`;
  const midBarId = `${uid}-mid-bar`;
  const botHookId = `${uid}-bot-hook`;
  const botWingId = `${uid}-bot-wing`;

  return (
    <a
      href="#"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
      aria-label="EditoLabs Home"
    >
      <span
        className={`relative flex ${iconSize} shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
          className="h-full w-full drop-shadow-[0_0_12px_rgba(249,115,22,0.45)]"
        >
          <defs>
            <linearGradient
              id={topArmId}
              x1="10"
              y1="35"
              x2="58"
              y2="18"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFE599" />
              <stop offset="55%" stopColor="#FFD14D" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient
              id={topWingId}
              x1="34"
              y1="18"
              x2="86"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFE082" />
              <stop offset="35%" stopColor="#FFF7DF" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
            <linearGradient
              id={midBarId}
              x1="36"
              y1="62"
              x2="75"
              y2="36"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="45%" stopColor="#FFE082" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
            <linearGradient
              id={botHookId}
              x1="12"
              y1="54"
              x2="62"
              y2="90"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#EA580C" />
              <stop offset="48%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#FACC15" />
            </linearGradient>
            <linearGradient
              id={botWingId}
              x1="54"
              y1="82"
              x2="90"
              y2="68"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="55%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#FFFBEB" />
            </linearGradient>
          </defs>

          {/* Top left arm */}
          <path
            d="M10.5 34.5C10.5 31.8 12 29.5 14.3 28.2L49.5 8.2C51.6 7 54.1 7 56.2 8.2L55.5 25L10.5 50.8V34.5Z"
            fill={`url(#${topArmId})`}
          />
          {/* Top bright folded right wing */}
          <path
            d="M33.5 17.3L49.5 8.2C51.6 7 54.1 7 56.2 8.2L87 25.5L72.2 34L44.5 18.6L33.5 24.8V17.3Z"
            fill={`url(#${topWingId})`}
          />
          {/* Subtle inner left bevel on top arm */}
          <path
            d="M10.5 34.5C10.5 31.8 12 29.5 14.3 28.2L33.5 17.3V37.6L10.5 50.8V34.5Z"
            fill="#FFF3C4"
            fillOpacity="0.28"
          />

          {/* Middle isometric bar */}
          <path
            d="M35.8 48.8L60.8 34.5L76.6 43.4L35.8 66.2V48.8Z"
            fill={`url(#${midBarId})`}
          />
          <path
            d="M35.8 48.8L44.5 43.8V61.3L35.8 66.2V48.8Z"
            fill="#EA580C"
            fillOpacity="0.35"
          />

          {/* Bottom-left orange-to-amber L-hook */}
          <path
            d="M32.4 47.6V65.6L64.8 84.3L54.2 90.4C51.9 91.7 49.1 91.7 46.8 90.4L14.3 71.7C12 70.4 10.5 68.1 10.5 65.4V60.2L32.4 47.6Z"
            fill={`url(#${botHookId})`}
          />

          {/* Bottom-right warm gold-to-white wing */}
          <path
            d="M52.8 75L76.8 61.3L92.5 70.3L68.6 84L52.8 75Z"
            fill={`url(#${botWingId})`}
          />
        </svg>
      </span>
      <span
        className={`font-display ${textSize} font-extrabold tracking-[-0.03em] text-white`}
      >
        EditoLabs
      </span>
    </a>
  );
}
