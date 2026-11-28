import type { PhotoCategory, PhotoWork } from '../types/portfolio';

export interface ParsedDriveLink {
  valid: boolean;
  fileId: string | null;
  embedUrl: string | null;
  watchUrl: string | null;
  thumbnailUrl: string | null;
  error?: string;
}

const DRIVE_ID_PATTERN = /^[a-zA-Z0-9_-]{18,}$/;

export function buildDriveEmbedUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview`;
}

export function buildDriveWatchUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/view`;
}

export function buildDriveThumbnailUrl(fileId: string, width = 1200): string {
  return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w${width}`;
}

export function parseGoogleDriveLink(rawInput: string): ParsedDriveLink {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      valid: false,
      fileId: null,
      embedUrl: null,
      watchUrl: null,
      thumbnailUrl: null,
      error: 'Enter a Google Drive video link or file ID.',
    };
  }

  // Allow direct Google Drive file IDs
  if (DRIVE_ID_PATTERN.test(trimmed)) {
    return {
      valid: true,
      fileId: trimmed,
      embedUrl: buildDriveEmbedUrl(trimmed),
      watchUrl: buildDriveWatchUrl(trimmed),
      thumbnailUrl: buildDriveThumbnailUrl(trimmed),
    };
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(trimmed);
  } catch {
    return {
      valid: false,
      fileId: null,
      embedUrl: null,
      watchUrl: null,
      thumbnailUrl: null,
      error: 'Invalid URL format. Paste a valid Google Drive share link.',
    };
  }

  const host = parsedUrl.hostname.toLowerCase();
  if (host !== 'drive.google.com' && host !== 'docs.google.com') {
    return {
      valid: false,
      fileId: null,
      embedUrl: null,
      watchUrl: null,
      thumbnailUrl: null,
      error: 'URL must be from drive.google.com.',
    };
  }

  if (parsedUrl.pathname.includes('/folders/')) {
    return {
      valid: false,
      fileId: null,
      embedUrl: null,
      watchUrl: null,
      thumbnailUrl: null,
      error: 'Folder links cannot be embedded as a video. Share a specific video file link instead.',
    };
  }

  // Pattern 1: /file/d/<ID>/view or /file/d/<ID>/preview or /file/d/<ID>
  const pathMatch = parsedUrl.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]{18,})/);
  if (pathMatch?.[1]) {
    const fileId = pathMatch[1];
    return {
      valid: true,
      fileId,
      embedUrl: buildDriveEmbedUrl(fileId),
      watchUrl: buildDriveWatchUrl(fileId),
      thumbnailUrl: buildDriveThumbnailUrl(fileId),
    };
  }

  // Pattern 2: ?id=<ID> (open?id=..., uc?id=..., thumbnail?id=...)
  const queryId = parsedUrl.searchParams.get('id');
  if (queryId && DRIVE_ID_PATTERN.test(queryId)) {
    return {
      valid: true,
      fileId: queryId,
      embedUrl: buildDriveEmbedUrl(queryId),
      watchUrl: buildDriveWatchUrl(queryId),
      thumbnailUrl: buildDriveThumbnailUrl(queryId),
    };
  }

  return {
    valid: false,
    fileId: null,
    embedUrl: null,
    watchUrl: null,
    thumbnailUrl: null,
    error: 'Could not extract a Google Drive file ID from this URL.',
  };
}

export interface NetworkAndViewportInput {
  viewportWidth: number;
  devicePixelRatio?: number;
  saveData?: boolean;
  effectiveType?: string;
}

export interface AdaptiveImageConfig {
  isMobile: boolean;
  isConstrainedNetwork: boolean;
  gridMaxDimension: number;
  lightboxMaxDimension: number;
  eagerCount: number;
  preloadAdjacent: boolean;
}

export function getAdaptiveImageConfig(input: NetworkAndViewportInput): AdaptiveImageConfig {
  const isMobile = input.viewportWidth < 768;
  const dpr = Math.min(Math.max(input.devicePixelRatio ?? 1, 1), 2);
  const slowTypes = new Set(['slow-2g', '2g', '3g']);
  const isConstrainedNetwork = Boolean(
    input.saveData || (input.effectiveType && slowTypes.has(input.effectiveType))
  );

  const baseGridWidth = isMobile ? 480 : 720;
  const gridMaxDimension = isConstrainedNetwork
    ? Math.round(baseGridWidth * 0.75)
    : Math.round(baseGridWidth * Math.min(dpr, 1.5));

  const lightboxMaxDimension = isConstrainedNetwork
    ? isMobile
      ? 1080
      : 1440
    : isMobile
      ? 1440
      : 2160;

  return {
    isMobile,
    isConstrainedNetwork,
    gridMaxDimension,
    lightboxMaxDimension,
    eagerCount: isMobile ? 2 : 3,
    preloadAdjacent: !isConstrainedNetwork,
  };
}

export function getAdjacentIndices(currentIndex: number, total: number): { prev: number; next: number } {
  if (total <= 0) {
    return { prev: -1, next: -1 };
  }
  if (total === 1) {
    return { prev: 0, next: 0 };
  }
  const normalized = ((currentIndex % total) + total) % total;
  return {
    prev: (normalized - 1 + total) % total,
    next: (normalized + 1) % total,
  };
}

export function filterPhotos(photos: PhotoWork[], category: PhotoCategory): PhotoWork[] {
  if (category === 'All') {
    return photos;
  }
  return photos.filter((photo) => photo.category === category);
}

export type SwipeAction = 'prev' | 'next' | 'dismiss' | 'none';

export function classifyTouchSwipe(
  deltaX: number,
  deltaY: number,
  velocityX: number,
  isZoomed: boolean
): SwipeAction {
  if (isZoomed) {
    return 'none';
  }
  const absX = Math.abs(deltaX);
  const absY = Math.abs(deltaY);

  // Vertical swipe-down to dismiss lightbox
  if (deltaY > 90 && absY > absX * 1.4) {
    return 'dismiss';
  }

  // Horizontal swipe to navigate next/previous frame
  const triggeredByDistance = absX > 56 && absX > absY * 1.15;
  const triggeredByVelocity = Math.abs(velocityX) > 0.45 && absX > 24 && absX > absY;

  if (triggeredByDistance || triggeredByVelocity) {
    return deltaX < 0 ? 'next' : 'prev';
  }

  return 'none';
}
