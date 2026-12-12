import { Link } from 'react-router';
import { CodeXml } from 'lucide-react';

const SIZES = {
  md: { tile: 'size-8 rounded-lg', icon: 18, text: 'text-lg', gap: 'gap-2.5' },
  lg: { tile: 'size-12 rounded-xl', icon: 26, text: 'text-3xl', gap: 'gap-3' },
};

// Pass to={null} where no router is available (e.g. the boot loader).
function Logo({ to = '/', compact = false, size = 'md' }) {
  const s = SIZES[size] || SIZES.md;
  const content = (
    <>
      <span className={`grid ${s.tile} shrink-0 place-items-center bg-linear-to-br from-primary to-secondary text-white shadow-md shadow-primary/25`}>
        <CodeXml size={s.icon} strokeWidth={2.5} aria-hidden="true" />
      </span>
      {!compact && (
        <span className={`${s.text} font-bold tracking-tight`}>
          Code<span className="text-primary">Lab</span>
        </span>
      )}
    </>
  );

  if (to === null) return <span className={`flex items-center ${s.gap}`}>{content}</span>;
  return (
    <Link to={to} className={`flex w-fit items-center ${s.gap}`} aria-label="CodeLab home">
      {content}
    </Link>
  );
}

export default Logo;
