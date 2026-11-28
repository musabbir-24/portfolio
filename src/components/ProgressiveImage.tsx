import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import { getFastMobilePreviewUrl } from '../utils/imageLoader';

interface ProgressiveImageProps {
  src: string;
  previewSrc?: string;
  alt: string;
  title?: string;
  className?: string;
  eager?: boolean;
  isMobile?: boolean;
  mobileMaxWidth?: number;
  cropFrame?: boolean;
}

export function ProgressiveImage({
  src,
  previewSrc,
  alt,
  title,
  className = '',
  eager = false,
  isMobile = false,
  mobileMaxWidth = 720,
  cropFrame = false,
}: ProgressiveImageProps) {
  const [resolvedSrc, setResolvedSrc] = useState<string>(previewSrc || src);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [errored, setErrored] = useState<boolean>(false);

  useEffect(() => {
    setErrored(false);
    if (previewSrc) {
      setResolvedSrc(previewSrc);
      return;
    }

    setResolvedSrc(src);
    if (!isMobile) {
      return;
    }

    let active = true;
    getFastMobilePreviewUrl(src, mobileMaxWidth).then((fastUrl) => {
      if (active && fastUrl && fastUrl !== src) {
        setResolvedSrc(fastUrl);
      }
    });

    return () => {
      active = false;
    };
  }, [src, previewSrc, isMobile, mobileMaxWidth]);

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#121214] to-[#08080A] text-[#71717A] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Camera className="w-6 h-6 mb-2 opacity-50" aria-hidden="true" />
        <span className="text-xs font-medium text-[#A1A1AA] line-clamp-2">
          {title || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0E0E10] ${className}`}>
      <img
        src={resolvedSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`w-full h-full object-cover transition-opacity duration-200 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${cropFrame ? 'scale-[1.58]' : ''}`}
      />
    </div>
  );
}
