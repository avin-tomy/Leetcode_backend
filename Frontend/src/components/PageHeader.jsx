import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

function PageHeader({ title, description, backTo, backLabel = 'Back', actions }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {backTo && (
          <Link to={backTo} className="mb-3 inline-flex items-center gap-1 text-sm text-base-content/60 transition-colors hover:text-base-content">
            <ArrowLeft size={14} /> {backLabel}
          </Link>
        )}
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {description && <p className="mt-1 text-sm text-base-content/60">{description}</p>}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
  );
}

export default PageHeader;
