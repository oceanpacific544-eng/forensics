import { useState } from 'react';
import { Microscope } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  caption?: string;
  aspect?: 'video' | '4/3' | 'square' | 'auto';
  className?: string;
  overlayTitle?: string;
  overlaySubtitle?: string;
}

export function MediaFrame({
  src,
  alt,
  caption,
  aspect = 'video',
  className = '',
  overlayTitle,
  overlaySubtitle,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  const aspectClass =
    aspect === 'video'
      ? 'aspect-video'
      : aspect === '4/3'
      ? 'aspect-[4/3]'
      : aspect === 'square'
      ? 'aspect-square'
      : 'h-full';

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-100 dark:bg-slate-900 p-6 text-center">
            <Microscope className="h-8 w-8 text-slate-400 dark:text-slate-500" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{alt}</p>
          </div>
        )}

        {(overlayTitle || overlaySubtitle) && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 pt-14 text-white">
            {overlayTitle && (
              <p className="font-display text-base font-semibold leading-snug">{overlayTitle}</p>
            )}
            {overlaySubtitle && (
              <p className="mt-1 text-xs text-slate-200">{overlaySubtitle}</p>
            )}
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
