import { Link } from 'react-router';
import { CodeXml } from 'lucide-react';

// Pass to={null} where no router is available (e.g. the boot loader).
function Logo({ to = '/', compact = false }) {
  const content = (
    <>
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-linear-to-br from-primary to-secondary text-white shadow-md shadow-primary/25">
        <CodeXml size={18} strokeWidth={2.5} aria-hidden="true" />
      </span>
      {!compact && (
        <span className="text-lg font-bold tracking-tight">
          Code<span className="text-primary">Lab</span>
        </span>
      )}
    </>
  );

  if (to === null) return <span className="flex items-center gap-2.5">{content}</span>;
  return (
    <Link to={to} className="flex items-center gap-2.5" aria-label="CodeLab home">
      {content}
    </Link>
  );
}

export default Logo;
