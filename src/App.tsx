import { useEffect, useMemo, useState } from 'react';
import { AboutAndContact } from './components/AboutAndContact';
import { HeroSection } from './components/HeroSection';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { PhotographyGallery } from './components/PhotographyGallery';
import { type CurateTab, StudioCurateModal } from './components/StudioCurateModal';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { VideoShowcase } from './components/VideoShowcase';
import { INITIAL_PHOTOS, INITIAL_VIDEOS } from './data/initialPortfolio';
import type { PhotoCategory, PhotoWork, VideoWork } from './types/portfolio';
import { filterPhotos, getAdaptiveImageConfig } from './utils/media';

const PHOTOS_STORAGE_KEY = 'nv_portfolio_photos_v1';
const VIDEOS_STORAGE_KEY = 'nv_portfolio_videos_v1';

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function readStoredList<T>(key: string, fallback: T[]): T[] {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [photos, setPhotos] = useState<PhotoWork[]>(() =>
    readStoredList(PHOTOS_STORAGE_KEY, INITIAL_PHOTOS)
  );
  const [videos, setVideos] = useState<VideoWork[]>(() =>
    readStoredList(VIDEOS_STORAGE_KEY, INITIAL_VIDEOS)
  );
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoWork | null>(null);
  const [curateOpen, setCurateOpen] = useState(false);
  const [curateTab, setCurateTab] = useState<CurateTab>('video');
  const [activeSection, setActiveSection] = useState('photography');

  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(PHOTOS_STORAGE_KEY, JSON.stringify(photos));
    } catch {
      // Ignore quota errors on large local data URLs
    }
  }, [photos]);

  useEffect(() => {
    try {
      window.localStorage.setItem(VIDEOS_STORAGE_KEY, JSON.stringify(videos));
    } catch {
      // Ignore storage errors
    }
  }, [videos]);

  useEffect(() => {
    const sectionIds = ['photography', 'films', 'about', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const adaptiveConfig = useMemo(() => {
    const nav = typeof navigator !== 'undefined' ? navigator : undefined;
    const conn = (nav as (Navigator & { connection?: NetworkInformationLike }) | undefined)
      ?.connection;
    return getAdaptiveImageConfig({
      viewportWidth,
      devicePixelRatio: typeof window !== 'undefined' ? window.devicePixelRatio : 1,
      saveData: conn?.saveData,
      effectiveType: conn?.effectiveType,
    });
  }, [viewportWidth]);

  const filteredPhotos = useMemo(
    () => filterPhotos(photos, activeCategory),
    [photos, activeCategory]
  );

  const featuredPhoto = photos.find((p) => p.featured) ?? photos[0] ?? INITIAL_PHOTOS[0];
  const featuredVideo = videos[0];

  const handleOpenPhoto = (photo: PhotoWork) => {
    const idxInFiltered = filteredPhotos.findIndex((item) => item.id === photo.id);
    if (idxInFiltered >= 0) {
      setLightboxIndex(idxInFiltered);
      return;
    }
    setActiveCategory('All');
    const idxAll = photos.findIndex((item) => item.id === photo.id);
    setLightboxIndex(idxAll >= 0 ? idxAll : 0);
  };

  const openCurateWithTab = (tab: CurateTab) => {
    setCurateTab(tab);
    setCurateOpen(true);
  };

  const handleAddVideo = (video: VideoWork) => {
    setVideos((prev) => [video, ...prev]);
  };

  const handleAddPhoto = (photo: PhotoWork) => {
    setPhotos((prev) => [photo, ...prev]);
    setActiveCategory('All');
  };

  const handleDeletePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDeleteVideo = (id: string) => {
    setVideos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetDefaults = () => {
    setPhotos(INITIAL_PHOTOS);
    setVideos(INITIAL_VIDEOS);
    setActiveCategory('All');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F4]">
      <Navbar
        activeSection={activeSection}
        onOpenCurate={() => openCurateWithTab('video')}
      />

      <main>
        <HeroSection
          featuredPhoto={featuredPhoto}
          featuredVideo={featuredVideo}
          photoCount={photos.length}
          videoCount={videos.length}
          isMobile={adaptiveConfig.isMobile}
          onOpenPhoto={handleOpenPhoto}
          onOpenVideo={setActiveVideo}
        />

        <PhotographyGallery
          photos={filteredPhotos}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onOpenPhoto={handleOpenPhoto}
          onAddPhotoClick={() => openCurateWithTab('photo')}
          isMobile={adaptiveConfig.isMobile}
          mobileMaxWidth={adaptiveConfig.gridMaxDimension}
          eagerCount={adaptiveConfig.eagerCount}
        />

        <VideoShowcase
          videos={videos}
          isMobile={adaptiveConfig.isMobile}
          onPlayVideo={setActiveVideo}
          onAddDriveVideoClick={() => openCurateWithTab('video')}
        />

        <AboutAndContact />
      </main>

      <LightboxModal
        photos={filteredPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />

      <StudioCurateModal
        isOpen={curateOpen}
        initialTab={curateTab}
        photos={photos}
        videos={videos}
        onClose={() => setCurateOpen(false)}
        onAddVideo={handleAddVideo}
        onAddPhoto={handleAddPhoto}
        onDeletePhoto={handleDeletePhoto}
        onDeleteVideo={handleDeleteVideo}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
