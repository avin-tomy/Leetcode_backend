import { useState, useRef } from 'react';
import { Play, Pause } from 'lucide-react';

function Editorial({ secureUrl, thumbnailUrl, duration }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [mediaDuration, setMediaDuration] = useState(null);
  const [isHovering, setIsHovering] = useState(false);

  // Prefer the length reported by the video itself; fall back to the stored metadata.
  const totalDuration = mediaDuration || duration || 0;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Only ask the element to play/pause; isPlaying is updated from the element's own
  // play/pause/ended events so the button can't drift out of sync (e.g. when the video ends).
  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch((err) => console.error('Video playback failed:', err));
    } else {
      video.pause();
    }
  };

  if (!secureUrl) {
    return <span className="text-base-content/60">No video solution exists for this problem yet.</span>;
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h2 className="pb-4 text-base font-semibold">Video Solution</h2>

      <div
        className="relative rounded-xl overflow-hidden shadow-lg"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <video
          ref={videoRef}
          src={secureUrl}
          poster={thumbnailUrl}
          onClick={togglePlayPause}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            if (Number.isFinite(e.currentTarget.duration)) setMediaDuration(e.currentTarget.duration);
          }}
          className="w-full aspect-video bg-black cursor-pointer"
        />

        <div
          className={`absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/70 to-transparent p-4 transition-opacity ${
            isHovering || !isPlaying ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="flex items-center w-full mt-2">
            <button
              onClick={togglePlayPause}
              className="btn btn-circle btn-primary mr-3"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause /> : <Play />}
            </button>
            <span className="text-white text-sm mr-2">{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={totalDuration}
              step="0.1"
              value={currentTime}
              onChange={(e) => {
                if (videoRef.current) {
                  videoRef.current.currentTime = Number(e.target.value);
                }
              }}
              className="range range-primary range-xs flex-1"
              aria-label="Seek"
            />
            <span className="text-white text-sm ml-2">{formatTime(totalDuration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Editorial;
