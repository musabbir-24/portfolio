import { useEffect, useState } from 'react';
import { Check, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import type { PhotoCategory, PhotoWork, VideoWork } from '../types/portfolio';
import { parseGoogleDriveLink } from '../utils/media';
import { buildOptimizedImagePair } from '../utils/imageLoader';

export type CurateTab = 'video' | 'photo' | 'manage';

interface StudioCurateModalProps {
  isOpen: boolean;
  initialTab: CurateTab;
  photos: PhotoWork[];
  videos: VideoWork[];
  onClose: () => void;
  onAddVideo: (video: VideoWork) => void;
  onAddPhoto: (photo: PhotoWork) => void;
  onDeletePhoto: (id: string) => void;
  onDeleteVideo: (id: string) => void;
  onResetDefaults: () => void;
}

export function StudioCurateModal({
  isOpen,
  initialTab,
  photos,
  videos,
  onClose,
  onAddVideo,
  onAddPhoto,
  onDeletePhoto,
  onDeleteVideo,
  onResetDefaults,
}: StudioCurateModalProps) {
  const [activeTab, setActiveTab] = useState<CurateTab>(initialTab);

  // Google Drive Video form state
  const [driveInput, setDriveInput] = useState('');
  const [videoTitle, setVideoTitle] = useState('');
  const [videoCategory, setVideoCategory] = useState('Cinematography Reel');
  const [videoDuration, setVideoDuration] = useState('02:30');
  const [videoFormat, setVideoFormat] = useState('4K Master');
  const [videoDesc, setVideoDesc] = useState('');
  const [videoError, setVideoError] = useState<string | null>(null);

  // Photo form state
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCategory, setPhotoCategory] = useState<Exclude<PhotoCategory, 'All'>>('Monochrome');
  const [photoLocation, setPhotoLocation] = useState('');
  const [photoCamera, setPhotoCamera] = useState('Leica M11');
  const [photoUrl, setPhotoUrl] = useState('');
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedFull, setUploadedFull] = useState<string | null>(null);
  const [processingPhoto, setProcessingPhoto] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const parsedDrive = driveInput.trim() ? parseGoogleDriveLink(driveInput) : null;

  const handleVideoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseGoogleDriveLink(driveInput);
    if (!parsed.valid || !parsed.fileId || !parsed.embedUrl || !parsed.watchUrl) {
      setVideoError(parsed.error || 'Please enter a valid Google Drive video link.');
      return;
    }
    if (!videoTitle.trim()) {
      setVideoError('Enter a title for this film.');
      return;
    }

    const newVideo: VideoWork = {
      id: `video-${Date.now()}`,
      title: videoTitle.trim(),
      category: videoCategory.trim() || 'Cinematography Reel',
      year: String(new Date().getFullYear()),
      duration: videoDuration.trim() || '02:00',
      aspectRatioLabel: '16:9',
      driveUrl: driveInput.trim(),
      driveFileId: parsed.fileId,
      embedUrl: parsed.embedUrl,
      watchUrl: parsed.watchUrl,
      description:
        videoDesc.trim() || 'Master reel streamed directly via Google Drive link.',
      specs: {
        format: videoFormat.trim() || '4K Master',
        frameRate: '24 fps',
        colorSpace: 'Rec.709',
      },
    };

    onAddVideo(newVideo);
    setDriveInput('');
    setVideoTitle('');
    setVideoDesc('');
    setVideoError(null);
    onClose();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError(null);
    setProcessingPhoto(true);
    try {
      const { previewSrc, fullSrc } = await buildOptimizedImagePair(file, 720, 1920);
      setUploadedPreview(previewSrc);
      setUploadedFull(fullSrc);
      if (!photoTitle.trim()) {
        setPhotoTitle(file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '));
      }
    } catch {
      setPhotoError('Unable to process this image file. Try a JPEG, PNG, or WebP.');
    } finally {
      setProcessingPhoto(false);
    }
  };

  const handlePhotoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalSrc = uploadedFull || photoUrl.trim();
    if (!finalSrc) {
      setPhotoError('Upload an image file or provide a high-resolution image URL.');
      return;
    }
    if (!photoTitle.trim()) {
      setPhotoError('Enter a title for this photograph.');
      return;
    }

    const newPhoto: PhotoWork = {
      id: `photo-${Date.now()}`,
      title: photoTitle.trim(),
      category: photoCategory,
      year: String(new Date().getFullYear()),
      location: photoLocation.trim() || 'Studio Archive',
      src: finalSrc,
      previewSrc: uploadedPreview || undefined,
      aspectRatio: '4:3',
      exif: {
        camera: photoCamera.trim() || 'Leica M11',
        lens: '35mm f/1.4',
        focalLength: '35mm',
        aperture: 'f/2.0',
        shutter: '1/250s',
        iso: 'ISO 200',
      },
    };

    onAddPhoto(newPhoto);
    setPhotoTitle('');
    setPhotoLocation('');
    setPhotoUrl('');
    setUploadedPreview(null);
    setUploadedFull(null);
    setPhotoError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Curate portfolio photography and Google Drive videos"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-6"
    >
      <div className="w-full sm:max-w-xl max-h-[90vh] flex flex-col bg-[#0B0B0D] border-t sm:border border-white/[0.12] rounded-t-3xl sm:rounded-2xl overflow-hidden">
        {/* Mobile grab handle */}
        <div className="sm:hidden w-10 h-1 bg-white/20 rounded-full mx-auto mt-3" />

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
          <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F4]">
            Curate Portfolio Works
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close curate modal"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="px-6 pt-4">
          <div
            role="tablist"
            aria-label="Curate sections"
            className="grid grid-cols-3 gap-1 p-1 bg-[#050505] border border-white/[0.08] rounded-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'video'}
              onClick={() => setActiveTab('video')}
              className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'video'
                  ? 'bg-[#F5F5F4] text-[#050505]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              Drive Video
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'photo'}
              onClick={() => setActiveTab('photo')}
              className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'photo'
                  ? 'bg-[#F5F5F4] text-[#050505]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              Add Photo
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'manage'}
              onClick={() => setActiveTab('manage')}
              className={`min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeTab === 'manage'
                  ? 'bg-[#F5F5F4] text-[#050505]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              Manage ({photos.length + videos.length})
            </button>
          </div>
        </div>

        {/* Scrollable Tab Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {activeTab === 'video' && (
            <form onSubmit={handleVideoSubmit} className="space-y-4">
              <div>
                <label htmlFor="drive-url-input" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  Google Drive Video Link
                </label>
                <input
                  id="drive-url-input"
                  type="text"
                  value={driveInput}
                  onChange={(e) => {
                    setDriveInput(e.target.value);
                    setVideoError(null);
                  }}
                  placeholder="https://drive.google.com/file/d/.../view"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#050505] border border-white/[0.12] rounded-xl text-[#F5F5F4] placeholder-[#52525B] focus:outline-none focus:border-[#D4A853]"
                />
                {parsedDrive && (
                  <p
                    className={`mt-1.5 text-xs flex items-center gap-1.5 ${
                      parsedDrive.valid ? 'text-[#D4A853]' : 'text-red-400'
                    }`}
                  >
                    {parsedDrive.valid ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="font-mono truncate">
                          Verified Drive ID: {parsedDrive.fileId}
                        </span>
                      </>
                    ) : (
                      <span>{parsedDrive.error}</span>
                    )}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="video-title-input" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  Film Title
                </label>
                <input
                  id="video-title-input"
                  type="text"
                  value={videoTitle}
                  onChange={(e) => {
                    setVideoTitle(e.target.value);
                    setVideoError(null);
                  }}
                  placeholder="Midnight Kyoto Reel"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#050505] border border-white/[0.12] rounded-xl text-[#F5F5F4] placeholder-[#52525B] focus:outline-none focus:border-[#D4A853]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="video-duration-input" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                    Duration
                  </label>
                  <input
                    id="video-duration-input"
                    type="text"
                    value={videoDuration}
                    onChange={(e) => setVideoDuration(e.target.value)}
                    placeholder="02:30"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono bg-[#050505] border border-white/[0.12] rounded-xl text-[#F5F5F4] focus:outline-none focus:border-[#D4A853]"
                  />
                </div>
                <div>
                  <label htmlFor="video-format-input" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                    Format
                  </label>
                  <input
                    id="video-format-input"
                    type="text"
                    value={videoFormat}
                    onChange={(e) => setVideoFormat(e.target.value)}
                    placeholder="4K Anamorphic"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#050505] border border-white/[0.12] rounded-xl text-[#F5F5F4] focus:outline-none focus:border-[#D4A853]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="video-desc-input" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  Notes (Optional)
                </label>
                <textarea
                  id="video-desc-input"
                  rows={2}
                  value={videoDesc}
                  onChange={(e) => setVideoDesc(e.target.value)}
                  placeholder="Camera package, lenses, or grading notes..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#050505] border border-white/[0.12] rounded-xl text-[#F5F5F4] placeholder-[#52525B] focus:outline-none focus:border-[#D4A853]"
                />
              </div>

              {videoError && (
                <p role="alert" className="text-xs text-red-400">
                  {videoError}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[44px] px-5 py-2.5 text-sm font-medium bg-[#D4A853] hover:bg-[#E0B86A] text-[#050505] rounded-xl transition-colors"
              >
                Add Google Drive Video
              </button>
            </form>
          )}

          {activeTab === 'photo' && (
            <form onSubmit={handlePhotoSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="photo-file-input"
                  className="flex flex-col items-center justify-center min-h-[96px] p-4 rounded-xl border border-dashed border-white/[0.18] bg-[#050505] hover:border-[#D4A853]/60 cursor-pointer transition-colors text-center"
                >
                  <Upload className="w-5 h-5 text-[#A1A1AA] mb-1.5" aria-hidden="true" />
                  <span className="text-xs font-medium text-[#F5F5F4]">
                    {processingPhoto
                      ? 'Optimizing mobile WebP preview...'
                      : uploadedPreview
                        ? 'Optimized mobile preview ready'
                        : 'Select high-resolution photo from device'}
                  </span>
                  <span className="text-[11px] text-[#71717A] mt-0.5">
                    Auto-generates fast mobile WebP thumbnail + full-res lightbox frame
                  </span>
                  <input
                    id="photo-file-input"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </div>

              <div>
                <label htmlFor="photo-url-input" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  Or Image URL
                </label>
                <input
                  id="photo-url-input"
                  type="url"
                  value={photoUrl}
                  onChange={(e) => {
                    setPhotoUrl(e.target.value);
                    setPhotoError(null);
                  }}
                  placeholder="https://..."
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#050505] border border-white/[0.12] rounded-xl text-[#F5F5F4] placeholder-[#52525B] focus:outline-none focus:border-[#D4A853]"
                />
              </div>

              <div>
                <label htmlFor="photo-title-input" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  Photograph Title
                </label>
                <input
                  id="photo-title-input"
                  type="text"
                  value={photoTitle}
                  onChange={(e) => {
                    setPhotoTitle(e.target.value);
                    setPhotoError(null);
                  }}
                  placeholder="Nocturne in Kyoto"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#050505] border border-white/[0.12] rounded-xl text-[#F5F5F4] placeholder-[#52525B] focus:outline-none focus:border-[#D4A853]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="photo-category-select" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                    Category
                  </label>
                  <select
                    id="photo-category-select"
                    value={photoCategory}
                    onChange={(e) =>
                      setPhotoCategory(e.target.value as Exclude<PhotoCategory, 'All'>)
                    }
                    className="w-full min-h-[44px] px-3 py-2.5 text-sm bg-[#050505] border border-white/[0.12] rounded-xl text-[#F5F5F4] focus:outline-none focus:border-[#D4A853]"
                  >
                    <option value="Monochrome">Monochrome</option>
                    <option value="Street">Street</option>
                    <option value="Portrait">Portrait</option>
                    <option value="Architecture">Architecture</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="photo-location-input" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                    Location
                  </label>
                  <input
                    id="photo-location-input"
                    type="text"
                    value={photoLocation}
                    onChange={(e) => setPhotoLocation(e.target.value)}
                    placeholder="Tokyo, Japan"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#050505] border border-white/[0.12] rounded-xl text-[#F5F5F4] placeholder-[#52525B] focus:outline-none focus:border-[#D4A853]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="photo-camera-input" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  Camera Body
                </label>
                <input
                  id="photo-camera-input"
                  type="text"
                  value={photoCamera}
                  onChange={(e) => setPhotoCamera(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#050505] border border-white/[0.12] rounded-xl text-[#F5F5F4] focus:outline-none focus:border-[#D4A853]"
                />
              </div>

              {photoError && (
                <p role="alert" className="text-xs text-red-400">
                  {photoError}
                </p>
              )}

              <button
                type="submit"
                disabled={processingPhoto}
                className="w-full min-h-[44px] px-5 py-2.5 text-sm font-medium bg-[#F5F5F4] hover:bg-white text-[#050505] rounded-xl transition-colors disabled:opacity-50"
              >
                Add Photograph to Archive
              </button>
            </form>
          )}

          {activeTab === 'manage' && (
            <div className="space-y-5">
              <div>
                <h4 className="text-xs font-medium text-[#A1A1AA] mb-2">
                  Google Drive Films ({videos.length})
                </h4>
                <ul className="divide-y divide-white/[0.08] border border-white/[0.08] rounded-xl bg-[#050505]">
                  {videos.map((v) => (
                    <li key={v.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#F5F5F4] truncate">{v.title}</p>
                        <p className="text-xs font-mono text-[#71717A] truncate">{v.driveFileId}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteVideo(v.id)}
                        aria-label={`Delete video '${v.title}'`}
                        className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[#A1A1AA] hover:text-red-400 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-medium text-[#A1A1AA] mb-2">
                  Photographs ({photos.length})
                </h4>
                <ul className="divide-y divide-white/[0.08] border border-white/[0.08] rounded-xl bg-[#050505]">
                  {photos.map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#F5F5F4] truncate">{p.title}</p>
                        <p className="text-xs text-[#71717A] truncate">
                          {p.category} · {p.location}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeletePhoto(p.id)}
                        aria-label={`Delete photograph '${p.title}'`}
                        className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-[#A1A1AA] hover:text-red-400 transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={onResetDefaults}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F4] border border-white/[0.1] rounded-xl transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restore Default Showcase</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
