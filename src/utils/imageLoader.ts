const preloadedUrls = new Set<string>();
const optimizedPreviewCache = new Map<string, string>();

export function preloadImageUrl(url: string): void {
  if (!url || typeof window === 'undefined' || preloadedUrls.has(url)) {
    return;
  }
  preloadedUrls.add(url);
  const img = new Image();
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img.src = url;
}

/**
 * Generates fast-loading mobile WebP previews from oversized images or local file uploads
 * using an offscreen canvas so smartphones decode lightweight grids rapidly while reserving
 * full resolution for lightbox inspection.
 */
export async function buildOptimizedImagePair(
  file: File,
  gridMaxDim = 720,
  lightboxMaxDim = 1920
): Promise<{ previewSrc: string; fullSrc: string }> {
  const rawDataUrl = await readFileAsDataUrl(file);
  try {
    const img = await loadImageElement(rawDataUrl);
    const previewSrc = resizeToWebpDataUrl(img, gridMaxDim, 0.78);
    const fullSrc =
      Math.max(img.naturalWidth, img.naturalHeight) > lightboxMaxDim
        ? resizeToWebpDataUrl(img, lightboxMaxDim, 0.88)
        : rawDataUrl;

    return { previewSrc, fullSrc };
  } catch {
    return { previewSrc: rawDataUrl, fullSrc: rawDataUrl };
  }
}

/**
 * Creates a lightweight cached mobile thumbnail on the fly for high-res local assets
 * when displayed on small mobile viewports.
 */
export async function getFastMobilePreviewUrl(
  src: string,
  maxWidth: number
): Promise<string> {
  if (!src || typeof window === 'undefined') {
    return src;
  }
  const cacheKey = `${src}::${maxWidth}`;
  const cached = optimizedPreviewCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  // Only attempt canvas downscale on same-origin assets or data URLs to avoid CORS taint
  if (!src.startsWith('/') && !src.startsWith('data:')) {
    return src;
  }

  try {
    const img = await loadImageElement(src);
    if (img.naturalWidth <= maxWidth) {
      optimizedPreviewCache.set(cacheKey, src);
      return src;
    }
    const downscaled = resizeToWebpDataUrl(img, maxWidth, 0.82);
    optimizedPreviewCache.set(cacheKey, downscaled);
    return downscaled;
  } catch {
    return src;
  }
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to decode image.'));
    img.src = src;
  });
}

function resizeToWebpDataUrl(
  img: HTMLImageElement,
  maxDimension: number,
  quality: number
): string {
  const { naturalWidth, naturalHeight } = img;
  const scale = Math.min(1, maxDimension / Math.max(naturalWidth, naturalHeight));
  const width = Math.max(1, Math.round(naturalWidth * scale));
  const height = Math.max(1, Math.round(naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return img.src;
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, width, height);

  const webp = canvas.toDataURL('image/webp', quality);
  if (webp.startsWith('data:image/webp')) {
    return webp;
  }
  return canvas.toDataURL('image/jpeg', quality);
}
