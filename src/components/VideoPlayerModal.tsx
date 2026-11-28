import { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { VideoWork } from '../types/portfolio';

interface VideoPlayerModalProps {
  video: VideoWork | null;
  onClose: () => void;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  const [iframeReady, setIframeReady] = useState(false);

  useEffect(() => {
    if (!video) return;
    setIframeReady(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [video, onClose]);

  if (!video) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Google Drive video player: ${video.title}`}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col justify-center p-4 sm:p-8"
    >
      <div className="w-full max-w-5xl mx-auto flex flex-col">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="min-w-0">
            <h3 className="text-lg sm:text-xl font-semibold text-[#F5F5F4] truncate">
              {video.title}
            </h3>
            <p className="text-xs text-[#A1A1AA] font-mono tabular-nums mt-0.5 truncate">
              {video.category} · {video.duration} · {video.specs.format} · {video.specs.frameRate}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl bg-[#141416] border border-white/[0.12] text-[#F5F5F4] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* 16:9 Google Drive Embed Container */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#0A0A0C] border border-white/[0.12]">
          {!iframeReady && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
              <p className="text-sm font-medium text-[#F5F5F4]">
                Loading Google Drive Stream...
              </p>
              <p className="text-xs font-mono text-[#71717A] mt-1">
                File ID: {video.driveFileId}
              </p>
            </div>
          )}

          <iframe
            src={video.embedUrl}
            title={`${video.title} — Google Drive Video Player`}
            allow="autoplay; fullscreen; encrypted-media"
            onLoad={() => setIframeReady(true)}
            className="relative z-10 w-full h-full border-0"
          />
        </div>

        {/* Bottom Info & Fallback Direct Drive Link */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A1A1AA]">
          <p className="leading-relaxed">
            Ensure your Google Drive video permission is set to &ldquo;Anyone with the link can
            view&rdquo; for inline playback.
          </p>
          <a
            href={video.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#141416] border border-white/[0.12] text-[#F5F5F4] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open in Google Drive</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
