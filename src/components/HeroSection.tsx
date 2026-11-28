import { ArrowDownRight, Play } from 'lucide-react';
import type { PhotoWork, VideoWork } from '../types/portfolio';
import { ProgressiveImage } from './ProgressiveImage';

interface HeroSectionProps {
  featuredPhoto: PhotoWork;
  featuredVideo?: VideoWork;
  photoCount: number;
  videoCount: number;
  isMobile: boolean;
  onOpenPhoto: (photo: PhotoWork) => void;
  onOpenVideo: (video: VideoWork) => void;
}

export function HeroSection({
  featuredPhoto,
  featuredVideo,
  photoCount,
  videoCount,
  isMobile,
  onOpenPhoto,
  onOpenVideo,
}: HeroSectionProps) {
  return (
    <section id="top" className="pt-8 pb-12 md:pt-14 md:pb-20 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#A1A1AA] mb-4">
                Photography & Cinematography · Zurich / Tokyo
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight leading-[1.06] text-[#F5F5F4] text-balance">
                Light, Shadow & Motion.
              </h1>
              <p className="mt-5 text-base text-[#A1A1AA] leading-relaxed max-w-md">
                Quiet architectural studies, nocturnal street frames, and anamorphic short films
                archived in high resolution and streamed directly from master reels.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#photography"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-medium text-[#050505] bg-[#F5F5F4] hover:bg-white rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
              >
                <span>Explore Gallery</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              {featuredVideo && (
                <button
                  type="button"
                  onClick={() => onOpenVideo(featuredVideo)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#F5F5F4] hover:text-[#D4A853] border border-white/[0.14] hover:border-[#D4A853]/50 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Watch Showreel</span>
                </button>
              )}
            </div>
          </div>

          {/* Hero Visual Frame */}
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => onOpenPhoto(featuredPhoto)}
              aria-label={`View high-resolution photograph: ${featuredPhoto.title}`}
              className="group relative block w-full h-[280px] sm:h-[380px] lg:h-[460px] rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0B0B0D] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
            >
              <ProgressiveImage
                src={featuredPhoto.src}
                previewSrc={featuredPhoto.previewSrc}
                alt={`${featuredPhoto.title} — ${featuredPhoto.location}`}
                title={featuredPhoto.title}
                eager
                isMobile={isMobile}
                className="w-full h-full transition-gallery group-hover:scale-[1.015]"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm sm:text-base font-medium text-[#F5F5F4]">
                    {featuredPhoto.title}
                  </p>
                  <p className="text-xs text-[#D4D4D8] mt-0.5 font-mono tabular-nums">
                    {featuredPhoto.location} · {featuredPhoto.exif.camera} · {featuredPhoto.exif.aperture}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#D4A853] whitespace-nowrap shrink-0">
                  Inspect Frame
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Metrics Strip */}
        <div className="mt-10 md:mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F4] tabular-nums">
              {String(photoCount).padStart(2, '0')}
            </p>
            <p className="text-xs text-[#A1A1AA] mt-1">Curated Stills</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F4] tabular-nums">
              {String(videoCount).padStart(2, '0')}
            </p>
            <p className="text-xs text-[#A1A1AA] mt-1">Drive Cinema Reels</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F4]">
              100 MP
            </p>
            <p className="text-xs text-[#A1A1AA] mt-1">Medium Format Archive</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F4]">
              2.39:1
            </p>
            <p className="text-xs text-[#A1A1AA] mt-1">Anamorphic Mastering</p>
          </div>
        </div>
      </div>
    </section>
  );
}
