import { ExternalLink, Play, Plus } from 'lucide-react';
import type { VideoWork } from '../types/portfolio';
import { ProgressiveImage } from './ProgressiveImage';

interface VideoShowcaseProps {
  videos: VideoWork[];
  isMobile: boolean;
  onPlayVideo: (video: VideoWork) => void;
  onAddDriveVideoClick: () => void;
}

function CinemaSlatePoster({ video }: { video: VideoWork }) {
  return (
    <div className="relative w-full h-full bg-[#09090B] flex flex-col justify-between p-5 sm:p-6 select-none overflow-hidden">
      {/* Minimalist editorial viewfinder lines */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
        viewBox="0 0 400 225"
        preserveAspectRatio="none"
      >
        <line x1="24" y1="24" x2="54" y2="24" stroke="#F5F5F4" strokeWidth="1" />
        <line x1="24" y1="24" x2="24" y2="54" stroke="#F5F5F4" strokeWidth="1" />
        <line x1="376" y1="24" x2="346" y2="24" stroke="#F5F5F4" strokeWidth="1" />
        <line x1="376" y1="24" x2="376" y2="54" stroke="#F5F5F4" strokeWidth="1" />
        <line x1="24" y1="201" x2="54" y2="201" stroke="#F5F5F4" strokeWidth="1" />
        <line x1="24" y1="201" x2="24" y2="171" stroke="#F5F5F4" strokeWidth="1" />
        <line x1="376" y1="201" x2="346" y2="201" stroke="#F5F5F4" strokeWidth="1" />
        <line x1="376" y1="201" x2="376" y2="171" stroke="#F5F5F4" strokeWidth="1" />
        <circle cx="200" cy="112.5" r="28" stroke="#D4A853" strokeOpacity="0.45" strokeWidth="0.75" fill="none" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#A1A1AA] tabular-nums">
        <span>{video.aspectRatioLabel}</span>
        <span>{video.specs.frameRate}</span>
      </div>

      {/* Keep center open for the overlay Play button */}
      <div className="relative z-10 my-auto h-16" aria-hidden="true" />

      <div className="relative z-10 flex items-end justify-between gap-4 pt-4">
        <div className="min-w-0">
          <p className="font-serif italic text-lg sm:text-xl text-[#F5F5F4] tracking-wide truncate">
            {video.title}
          </p>
          <p className="text-[11px] font-mono text-[#71717A] mt-0.5 tabular-nums">
            Google Drive Master · {video.duration}
          </p>
        </div>
        <div className="text-right text-[11px] font-mono text-[#71717A] shrink-0">
          <span className="block">{video.specs.format}</span>
          <span className="block">{video.specs.colorSpace}</span>
        </div>
      </div>
    </div>
  );
}

export function VideoShowcase({
  videos,
  isMobile,
  onPlayVideo,
  onAddDriveVideoClick,
}: VideoShowcaseProps) {
  return (
    <section id="films" className="py-12 md:py-20 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 md:mb-12">
          <div>
            <p className="text-xs font-medium text-[#A1A1AA] mb-2">
              02. Motion & Showreels
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F4]">
              Selected Films via Google Drive
            </h2>
          </div>

          <button
            type="button"
            onClick={onAddDriveVideoClick}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-xs font-medium text-[#050505] bg-[#D4A853] hover:bg-[#E0B86A] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add Drive Video</span>
          </button>
        </div>

        {/* Films Grid */}
        {videos.length === 0 ? (
          <div className="py-16 px-6 text-center border border-white/[0.08] rounded-2xl bg-[#0A0A0C]">
            <p className="text-base font-medium text-[#F5F5F4]">No Drive videos added yet.</p>
            <p className="text-sm text-[#A1A1AA] mt-1 mb-6">
              Paste any Google Drive video share link to showcase it in the cinema player.
            </p>
            <button
              type="button"
              onClick={onAddDriveVideoClick}
              className="min-h-[44px] px-5 py-2 text-xs font-medium bg-[#D4A853] text-[#050505] rounded-lg hover:bg-[#E0B86A] transition-colors"
            >
              Add First Drive Link
            </button>
          </div>
        ) : (
          <div data-testid="video-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {videos.map((video, idx) => {
              const isLead = idx === 0;
              return (
                <article
                  key={video.id}
                  className={`flex flex-col ${isLead ? 'lg:col-span-12' : 'lg:col-span-6'}`}
                >
                  <div className="relative group rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0B0B0D]">
                    <button
                      type="button"
                      onClick={() => onPlayVideo(video)}
                      aria-label={`Play Google Drive film: ${video.title}`}
                      className={`relative block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] ${
                        isLead ? 'aspect-[16/9] max-h-[520px]' : 'aspect-[16/9]'
                      }`}
                    >
                      {video.posterSrc ? (
                        <ProgressiveImage
                          src={video.posterSrc}
                          alt={`${video.title} film still`}
                          title={video.title}
                          isMobile={isMobile}
                          className="w-full h-full transition-gallery group-hover:scale-[1.015]"
                        />
                      ) : (
                        <CinemaSlatePoster video={video} />
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex items-center justify-center">
                        <span className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/75 border border-white/25 text-[#F5F5F4] group-hover:border-[#D4A853] group-hover:text-[#D4A853] transition-colors duration-150">
                          <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Clean Metadata Row */}
                  <div className="mt-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-3">
                        <h3 className="text-base sm:text-lg font-medium text-[#F5F5F4] truncate">
                          {video.title}
                        </h3>
                        <span className="text-xs font-mono text-[#D4A853] tabular-nums whitespace-nowrap shrink-0">
                          {video.duration}
                        </span>
                      </div>
                      <p className="text-xs text-[#A1A1AA] mt-1">
                        {video.category} · {video.year} ·{' '}
                        <span className="font-mono text-[#71717A] tabular-nums">
                          {video.specs.format} · {video.specs.frameRate}
                        </span>
                      </p>
                      <p className="text-sm text-[#A1A1AA] mt-2 leading-relaxed max-w-2xl">
                        {video.description}
                      </p>
                    </div>

                    <a
                      href={video.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F4] transition-colors whitespace-nowrap shrink-0 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] rounded-lg"
                    >
                      <span>Open Drive</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
