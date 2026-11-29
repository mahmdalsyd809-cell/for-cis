import cisLogo from '../assets/cis-logo.png';

interface CisLogoBadgeProps {
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<CisLogoBadgeProps['size']>, string> = {
  sm: 'h-12 w-auto',
  md: 'h-16 w-auto',
  lg: 'h-24 w-auto',
};

/**
 * Displays the CIS New Cairo Institute logo statically and cleanly
 * inside a high-contrast badge frame with zero animation or distortion.
 */
export default function CisLogoBadge({ size = 'md' }: CisLogoBadgeProps) {
  return (
    <div className="inline-flex items-center gap-3 rounded-2xl border border-cyan-400/30 bg-white/95 px-3.5 py-2 shadow-lg shadow-cyan-950/40">
      <img
        src={cisLogo}
        alt="CIS New Cairo Institute Logo"
        className={`${SIZE_CLASSES[size]} select-none object-contain`}
        draggable={false}
      />
    </div>
  );
}
