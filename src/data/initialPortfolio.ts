import type { PhotoWork, VideoWork } from '../types/portfolio';
import { buildDriveEmbedUrl, buildDriveWatchUrl } from '../utils/media';

export const INITIAL_PHOTOS: PhotoWork[] = [
  {
    id: 'photo-alpine-03',
    title: 'Obsidian Spire Above Mist',
    category: 'Monochrome',
    year: '2025',
    location: 'Dolomites, Italy',
    src: '/src/assets/images/photo_alpine_ridge_1795879832884.jpg',
    aspectRatio: '4:3',
    exif: {
      camera: 'Leica M11 Monochrom',
      lens: 'APO-Summicron 50mm f/2',
      focalLength: '50mm',
      aperture: 'f/8.0',
      shutter: '1/1000s',
      iso: 'ISO 125',
    },
  },
  {
    id: 'photo-tokyo-02',
    title: 'Shinjuku Monsoon, 01:14 AM',
    category: 'Street',
    year: '2026',
    location: 'Tokyo, Japan',
    src: '/src/assets/images/photo_tokyo_rain_1795879832637.jpg',
    aspectRatio: '3:4',
    exif: {
      camera: 'Leica M11',
      lens: 'Summicron-M 35mm f/2',
      focalLength: '35mm',
      aperture: 'f/2.0',
      shutter: '1/60s',
      iso: 'ISO 1600',
    },
  },
  {
    id: 'photo-portrait-04',
    title: 'Study in Chiaroscuro',
    category: 'Portrait',
    year: '2026',
    location: 'Paris, France',
    src: '/src/assets/images/photo_editorial_portrait_1795879833783.jpg',
    aspectRatio: '3:4',
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 90mm f/2.5V',
      focalLength: '90mm',
      aperture: 'f/2.8',
      shutter: '1/200s',
      iso: 'ISO 64',
    },
  },
  {
    id: 'photo-brutalist-05',
    title: 'Concrete Diagonals, West Wing',
    category: 'Architecture',
    year: '2025',
    location: 'Berlin, Germany',
    src: '/src/assets/images/photo_brutalist_arch_1795879832886.jpg',
    aspectRatio: '4:3',
    cropFrame: true,
    exif: {
      camera: 'Hasselblad X2D 100C',
      lens: 'XCD 38mm f/2.5V',
      focalLength: '38mm',
      aperture: 'f/11',
      shutter: '1/320s',
      iso: 'ISO 64',
    },
  },
  {
    id: 'photo-monolith-01',
    title: 'Shaft of Light, Pavilion IV',
    category: 'Architecture',
    year: '2026',
    location: 'Basel, Switzerland',
    src: '/src/assets/images/hero_monolith_cinema_1795879832024.jpg',
    aspectRatio: '16:9',
    featured: true,
    exif: {
      camera: 'Leica M11',
      lens: 'Summilux-M 35mm f/1.4 ASPH',
      focalLength: '35mm',
      aperture: 'f/2.8',
      shutter: '1/250s',
      iso: 'ISO 125',
    },
  },
];

const DEMO_DRIVE_ID_1 = '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms';
const DEMO_DRIVE_ID_2 = '1t6b8mZ0W1yQ9kR3pN7vL2xJ5cH8fD4sA9qE1wP6zM';
const DEMO_DRIVE_ID_3 = '1k4J9nM2pQ7wR5xV8zB3cL6fH1dG9sA2eT8yU5oI3pK';

export const INITIAL_VIDEOS: VideoWork[] = [
  {
    id: 'video-saltflats-01',
    title: 'Salt Flats Nocturne',
    category: 'Cinematography Reel',
    year: '2026',
    duration: '03:18',
    aspectRatioLabel: '2.39:1',
    driveUrl: buildDriveWatchUrl(DEMO_DRIVE_ID_1),
    driveFileId: DEMO_DRIVE_ID_1,
    embedUrl: buildDriveEmbedUrl(DEMO_DRIVE_ID_1),
    watchUrl: buildDriveWatchUrl(DEMO_DRIVE_ID_1),
    posterSrc: '/src/assets/images/film_still_desert_1795879833351.jpg',
    description:
      'Anamorphic twilight study filmed across volcanic salt flats in Iceland. Graded for deep shadow retention and warm practical tungsten highlights.',
    specs: {
      format: '4K Open Gate',
      frameRate: '24 fps',
      colorSpace: 'LogC4 / Rec.709',
    },
  },
  {
    id: 'video-monolith-02',
    title: 'Concrete & Amber',
    category: 'Architectural Film',
    year: '2025',
    duration: '02:44',
    aspectRatioLabel: '16:9',
    driveUrl: buildDriveWatchUrl(DEMO_DRIVE_ID_2),
    driveFileId: DEMO_DRIVE_ID_2,
    embedUrl: buildDriveEmbedUrl(DEMO_DRIVE_ID_2),
    watchUrl: buildDriveWatchUrl(DEMO_DRIVE_ID_2),
    description:
      'A silent slow-cinema portrait of brutalist concrete light wells shifting from dawn to solar noon, streamed via Google Drive master.',
    specs: {
      format: '4K ProRes',
      frameRate: '23.976 fps',
      colorSpace: 'DCI-P3',
    },
  },
  {
    id: 'video-tokyo-03',
    title: 'Rain Study · Shinjuku',
    category: 'Documentary Short',
    year: '2026',
    duration: '04:05',
    aspectRatioLabel: '1.85:1',
    driveUrl: buildDriveWatchUrl(DEMO_DRIVE_ID_3),
    driveFileId: DEMO_DRIVE_ID_3,
    embedUrl: buildDriveEmbedUrl(DEMO_DRIVE_ID_3),
    watchUrl: buildDriveWatchUrl(DEMO_DRIVE_ID_3),
    description:
      'Handheld nocturnal vignette capturing wet asphalt reflections, ambient street acoustics, and late-night commuters in central Tokyo.',
    specs: {
      format: '4K Master',
      frameRate: '24 fps',
      colorSpace: 'Vision3 Emulation',
    },
  },
];
