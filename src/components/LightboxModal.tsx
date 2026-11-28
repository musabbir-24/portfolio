import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Info, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { PhotoWork } from '../types/portfolio';
import { classifyTouchSwipe, getAdjacentIndices } from '../utils/media';
import { preloadImageUrl } from '../utils/imageLoader';

interface LightboxModalProps {
  photos: PhotoWork[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [showExif, setShowExif] = useState(false);
  const [highResLoaded, setHighResLoaded] = useState(false);

  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const panStartRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(
    null
  );
  const lastTapRef = useRef<number>(0);

  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < photos.length;
  const currentPhoto = isOpen ? photos[currentIndex] : null;

  const goPrev = useCallback(() => {
    if (!isOpen || photos.length <= 1) return;
    const { prev } = getAdjacentIndices(currentIndex, photos.length);
    setZoomed(false);
    setPan({ x: 0, y: 0 });
    setDragOffset({ x: 0, y: 0 });
    onChangeIndex(prev);
  }, [isOpen, currentIndex, photos.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (!isOpen || photos.length <= 1) return;
    const { next } = getAdjacentIndices(currentIndex, photos.length);
    setZoomed(false);
    setPan({ x: 0, y: 0 });
    setDragOffset({ x: 0, y: 0 });
    onChangeIndex(next);
  }, [isOpen, currentIndex, photos.length, onChangeIndex]);

  // Reset per-image states & preload adjacent high-res frames
  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    setHighResLoaded(false);
    setZoomed(false);
    setPan({ x: 0, y: 0 });
    setDragOffset({ x: 0, y: 0 });

    const { prev, next } = getAdjacentIndices(currentIndex, photos.length);
    if (prev >= 0 && photos[prev]) preloadImageUrl(photos[prev].src);
    if (next >= 0 && photos[next]) preloadImageUrl(photos[next].src);
  }, [isOpen, currentIndex, photos]);

  // Keyboard shortcuts + body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key.toLowerCase() === 'z') {
        setZoomed((z) => {
          if (z) setPan({ x: 0, y: 0 });
          return !z;
        });
      } else if (e.key.toLowerCase() === 'i') {
        setShowExif((s) => !s);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, goPrev, goNext]);

  if (!isOpen || !currentPhoto || currentIndex === null) {
    return null;
  }

  const toggleZoom = () => {
    setZoomed((prev) => {
      if (prev) setPan({ x: 0, y: 0 });
      return !prev;
    });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];

    // Double-tap zoom detection for mobile
    const now = Date.now();
    if (now - lastTapRef.current < 280) {
      toggleZoom();
      lastTapRef.current = 0;
      return;
    }
    lastTapRef.current = now;

    if (zoomed) {
      panStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        originX: pan.x,
        originY: pan.y,
      };
    } else {
      touchStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        time: now,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];

    if (zoomed && panStartRef.current) {
      const dx = touch.clientX - panStartRef.current.x;
      const dy = touch.clientY - panStartRef.current.y;
      setPan({
        x: Math.max(-240, Math.min(240, panStartRef.current.originX + dx)),
        y: Math.max(-240, Math.min(240, panStartRef.current.originY + dy)),
      });
      return;
    }

    if (!zoomed && touchStartRef.current) {
      const dx = touch.clientX - touchStartRef.current.x;
      const dy = touch.clientY - touchStartRef.current.y;
      if (Math.abs(dx) > Math.abs(dy)) {
        setDragOffset({ x: dx * 0.45, y: 0 });
      } else if (dy > 0) {
        setDragOffset({ x: 0, y: dy * 0.45 });
      }
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoomed) {
      panStartRef.current = null;
      return;
    }
    if (!touchStartRef.current || e.changedTouches.length === 0) {
      setDragOffset({ x: 0, y: 0 });
      return;
    }

    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    const dt = Math.max(1, Date.now() - touchStartRef.current.time);
    const velocityX = dx / dt;
    touchStartRef.current = null;

    const action = classifyTouchSwipe(dx, dy, velocityX, zoomed);
    setDragOffset({ x: 0, y: 0 });

    if (action === 'next') {
      goNext();
    } else if (action === 'prev') {
      goPrev();
    } else if (action === 'dismiss') {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`High-resolution image viewer: ${currentPhoto.title}`}
      className="fixed inset-0 z-50 bg-black flex flex-col justify-between select-none"
    >
      {/* Top Bar */}
      <div className="relative z-20 flex items-center justify-between px-4 sm:px-6 py-3 bg-gradient-to-b from-black/90 to-transparent">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xs font-mono text-[#A1A1AA] tabular-nums whitespace-nowrap">
            {currentIndex + 1} / {photos.length}
          </span>
          <span className="text-xs sm:text-sm font-medium text-[#F5F5F4] truncate">
            {currentPhoto.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={toggleZoom}
            aria-label={zoomed ? 'Zoom out image' : 'Zoom in high-resolution image'}
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl text-[#D4D4D8] hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
          >
            {zoomed ? (
              <ZoomOut className="w-5 h-5" aria-hidden="true" />
            ) : (
              <ZoomIn className="w-5 h-5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowExif((s) => !s)}
            aria-expanded={showExif}
            aria-label="Toggle camera EXIF details"
            className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] ${
              showExif
                ? 'text-[#D4A853] bg-white/10'
                : 'text-[#D4D4D8] hover:text-white hover:bg-white/10'
            }`}
          >
            <Info className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close high-resolution viewer"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl text-[#D4D4D8] hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main High-Res Touch Canvas */}
      <div
        className="relative flex-1 flex items-center justify-center overflow-hidden touch-none px-2 sm:px-14"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Desktop Prev Arrow */}
        {photos.length > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photograph"
            className="hidden sm:inline-flex items-center justify-center absolute left-4 z-20 min-h-[48px] min-w-[48px] rounded-full bg-black/70 border border-white/15 text-[#F5F5F4] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <div
          onDoubleClick={toggleZoom}
          style={{
            transform: zoomed
              ? `translate3d(${pan.x}px, ${pan.y}px, 0) scale(2.1)`
              : `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) scale(1)`,
          }}
          className="relative max-w-full max-h-full flex items-center justify-center transition-transform duration-200 ease-out cursor-zoom-in"
        >
          {/* Optional instant preview underneath while full high-res decodes */}
          {currentPhoto.previewSrc && !highResLoaded && (
            <img
              src={currentPhoto.previewSrc}
              alt=""
              aria-hidden="true"
              className="max-h-[76vh] max-w-[94vw] object-contain blur-[2px] opacity-80"
            />
          )}
          <img
            src={currentPhoto.src}
            alt={`${currentPhoto.title} — ${currentPhoto.location}`}
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onLoad={() => setHighResLoaded(true)}
            className={`max-h-[78vh] max-w-[94vw] object-contain transition-opacity duration-200 ${
              currentPhoto.previewSrc && !highResLoaded ? 'opacity-0 absolute' : 'opacity-100'
            } ${currentPhoto.cropFrame ? 'scale-[1.25]' : ''}`}
          />
        </div>

        {/* Desktop Next Arrow */}
        {photos.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photograph"
            className="hidden sm:inline-flex items-center justify-center absolute right-4 z-20 min-h-[48px] min-w-[48px] rounded-full bg-black/70 border border-white/15 text-[#F5F5F4] hover:border-[#D4A853] hover:text-[#D4A853] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom Caption + Mobile Touch Navigation + EXIF Panel */}
      <div className="relative z-20 px-4 sm:px-6 pb-4 pt-3 bg-gradient-to-t from-black via-black/90 to-transparent">
        {showExif && (
          <div className="max-w-3xl mx-auto mb-3 p-4 rounded-xl bg-[#0E0E10] border border-white/[0.1] grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <span className="text-[#71717A] block">Camera</span>
              <span className="text-[#F5F5F4] font-medium">{currentPhoto.exif.camera}</span>
            </div>
            <div>
              <span className="text-[#71717A] block">Lens</span>
              <span className="text-[#F5F5F4] font-medium">{currentPhoto.exif.lens}</span>
            </div>
            <div>
              <span className="text-[#71717A] block">Exposure</span>
              <span className="text-[#F5F5F4] font-mono tabular-nums">
                {currentPhoto.exif.aperture} · {currentPhoto.exif.shutter} · {currentPhoto.exif.iso}
              </span>
            </div>
          </div>
        )}

        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#A1A1AA] truncate">
              {currentPhoto.location} · {currentPhoto.year} ·{' '}
              <span className="font-mono text-[#71717A]">
                {currentPhoto.exif.focalLength} · {currentPhoto.exif.aperture}
              </span>
            </p>
            <p className="text-[11px] text-[#71717A] sm:hidden mt-0.5">
              Swipe left/right · Double-tap to zoom · Swipe down to close
            </p>
          </div>

          {/* Mobile Thumb Prev/Next Buttons */}
          {photos.length > 1 && (
            <div className="flex sm:hidden items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl bg-[#141416] border border-white/[0.12] text-[#F5F5F4]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl bg-[#141416] border border-white/[0.12] text-[#F5F5F4]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
