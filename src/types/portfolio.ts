export type PhotoCategory = 'All' | 'Monochrome' | 'Street' | 'Portrait' | 'Architecture';

export interface ExifData {
  camera: string;
  lens: string;
  focalLength: string;
  aperture: string;
  shutter: string;
  iso: string;
}

export interface PhotoWork {
  id: string;
  title: string;
  category: Exclude<PhotoCategory, 'All'>;
  year: string;
  location: string;
  src: string;
  previewSrc?: string;
  aspectRatio: '16:9' | '3:4' | '4:3' | '1:1';
  exif: ExifData;
  featured?: boolean;
  cropFrame?: boolean;
}

export interface VideoSpecs {
  format: string;
  frameRate: string;
  colorSpace: string;
}

export interface VideoWork {
  id: string;
  title: string;
  category: string;
  year: string;
  duration: string;
  aspectRatioLabel: string;
  driveUrl: string;
  driveFileId: string;
  embedUrl: string;
  watchUrl: string;
  posterSrc?: string;
  description: string;
  specs: VideoSpecs;
}
