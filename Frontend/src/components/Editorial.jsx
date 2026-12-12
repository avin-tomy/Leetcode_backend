import { Clock, Film } from 'lucide-react';
import { formatDuration } from '../utils/problemMeta';
import EmptyState from './EmptyState';

// Native controls give users fullscreen, playback speed and volume for free.
function Editorial({ secureUrl, thumbnailUrl, duration }) {
  if (!secureUrl) {
    return <EmptyState icon={Film} title="No editorial yet" text="A video walkthrough hasn't been published for this problem." />;
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Video solution</h2>
        {duration > 0 && (
          <span className="badge badge-ghost badge-sm gap-1"><Clock size={12} />{formatDuration(duration)}</span>
        )}
      </div>
      <video
        src={secureUrl}
        poster={thumbnailUrl}
        controls
        preload="metadata"
        playsInline
        className="aspect-video w-full rounded-box border border-base-300 bg-black"
      />
    </div>
  );
}

export default Editorial;
