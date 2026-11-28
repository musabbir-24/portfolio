import { Plus } from 'lucide-react';
import type { PhotoCategory, PhotoWork } from '../types/portfolio';
import { ProgressiveImage } from './ProgressiveImage';

const CATEGORIES: PhotoCategory[] = ['All', 'Monochrome', 'Street', 'Portrait', 'Architecture'];

interface PhotographyGalleryProps {
  photos: PhotoWork[];
  activeCategory: PhotoCategory;
  onSelectCategory: (category: PhotoCategory) => void;
  onOpenPhoto: (photo: PhotoWork) => void;
  onAddPhotoClick: () => void;
  isMobile: boolean;
  mobileMaxWidth: number;
  eagerCount: number;
}

function getAspectClass(aspectRatio: PhotoWork['aspectRatio'], isWideFeatured: boolean): string {
  if (isWideFeatured) {
    return 'aspect-[16/10] sm:aspect-[16/9]';
  }
  switch (aspectRatio) {
    case '16:9':
      return 'aspect-[4/5] sm:aspect-[4/5]';
    case '3:4':
      return 'aspect-[4/5]';
    case '1:1':
      return 'aspect-square';
    case '4:3':
    default:
      return 'aspect-[4/5]';
  }
}

export function PhotographyGallery({
  photos,
  activeCategory,
  onSelectCategory,
  onOpenPhoto,
  onAddPhotoClick,
  isMobile,
  mobileMaxWidth,
  eagerCount,
}: PhotographyGalleryProps) {
  return (
    <section id="photography" className="py-12 md:py-20 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header + Category Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
          <div>
            <p className="text-xs font-medium text-[#A1A1AA] mb-2">
              01. Selected Photographs
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F4]">
              High-Resolution Archive
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter photographs by category"
              className="flex items-center gap-1 p-1 bg-[#0E0E10] border border-white/[0.08] rounded-xl overflow-x-auto max-w-full"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectCategory(category)}
                    className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] ${
                      isActive
                        ? 'bg-[#F5F5F4] text-[#050505]'
                        : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onAddPhotoClick}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-xs font-medium text-[#F5F5F4] border border-white/[0.12] hover:border-[#D4A853]/60 hover:text-[#D4A853] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Photo</span>
            </button>
          </div>
        </div>

        {/* Empty State */}
        {photos.length === 0 ? (
          <div className="py-16 px-6 text-center border border-white/[0.08] rounded-2xl bg-[#0A0A0C]">
            <p className="text-base font-medium text-[#F5F5F4]">
              No photographs in {activeCategory} yet.
            </p>
            <p className="text-sm text-[#A1A1AA] mt-1 mb-6">
              Select another category or add a new high-resolution frame to your archive.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="min-h-[44px] px-5 py-2 text-xs font-medium bg-[#F5F5F4] text-[#050505] rounded-lg hover:bg-white transition-colors"
            >
              View All Frames
            </button>
          </div>
        ) : (
          <div
            data-testid="photography-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-start"
          >
            {photos.map((photo, index) => {
              const isWideFeatured = Boolean(activeCategory === 'All' && index === 0);
              return (
                <article
                  key={photo.id}
                  className={`group flex flex-col ${isWideFeatured ? 'sm:col-span-2' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenPhoto(photo)}
                    aria-label={`Open ${photo.title} in high-resolution viewer`}
                    className={`relative w-full ${getAspectClass(
                      photo.aspectRatio,
                      isWideFeatured
                    )} rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0B0B0D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]`}
                  >
                    <ProgressiveImage
                      src={photo.src}
                      previewSrc={photo.previewSrc}
                      alt={`${photo.title} photographed in ${photo.location}`}
                      title={photo.title}
                      eager={index < eagerCount}
                      isMobile={isMobile}
                      mobileMaxWidth={mobileMaxWidth}
                      cropFrame={photo.cropFrame}
                      className="w-full h-full transition-gallery group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Unboxed Typographic Metadata */}
                  <div className="mt-3.5 flex items-baseline justify-between gap-4">
                    <h3 className="text-sm sm:text-base font-medium text-[#F5F5F4] truncate">
                      {photo.title}
                    </h3>
                    <span className="text-xs font-mono text-[#71717A] tabular-nums whitespace-nowrap shrink-0">
                      {photo.year}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#A1A1AA] truncate">
                    {photo.category} · {photo.location} ·{' '}
                    <span className="font-mono text-[#71717A] tabular-nums">
                      {photo.exif.aperture} · {photo.exif.iso}
                    </span>
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
