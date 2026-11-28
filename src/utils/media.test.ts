import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseGoogleDriveLink,
  getAdaptiveImageConfig,
  getAdjacentIndices,
  filterPhotos,
  classifyTouchSwipe,
} from './media';
import type { PhotoWork } from '../types/portfolio';

test('parseGoogleDriveLink extracts ID from standard /file/d/.../view URL', () => {
  const result = parseGoogleDriveLink(
    'https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/view?usp=sharing'
  );
  assert.equal(result.valid, true);
  assert.equal(result.fileId, '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms');
  assert.equal(
    result.embedUrl,
    'https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/preview'
  );
  assert.equal(
    result.watchUrl,
    'https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/view'
  );
});

test('parseGoogleDriveLink extracts ID from open?id= and raw file IDs', () => {
  const openUrl = parseGoogleDriveLink(
    'https://drive.google.com/open?id=1AbCdEfGhIjKlMnOpQrStUvWxYz012345'
  );
  assert.equal(openUrl.valid, true);
  assert.equal(openUrl.fileId, '1AbCdEfGhIjKlMnOpQrStUvWxYz012345');

  const rawId = parseGoogleDriveLink('1AbCdEfGhIjKlMnOpQrStUvWxYz012345');
  assert.equal(rawId.valid, true);
  assert.equal(rawId.fileId, '1AbCdEfGhIjKlMnOpQrStUvWxYz012345');
});

test('parseGoogleDriveLink rejects non-Drive URLs and folder links', () => {
  const youtube = parseGoogleDriveLink('https://youtube.com/watch?v=1234567890');
  assert.equal(youtube.valid, false);
  assert.match(youtube.error ?? '', /drive\.google\.com/i);

  const folder = parseGoogleDriveLink(
    'https://drive.google.com/drive/folders/1AbCdEfGhIjKlMnOpQrStUvWxYz012345'
  );
  assert.equal(folder.valid, false);
  assert.match(folder.error ?? '', /Folder links/i);
});

test('getAdaptiveImageConfig prioritizes fast mobile sizing and constrained networks', () => {
  const mobileFast = getAdaptiveImageConfig({
    viewportWidth: 390,
    devicePixelRatio: 2,
    effectiveType: '4g',
    saveData: false,
  });
  assert.equal(mobileFast.isMobile, true);
  assert.equal(mobileFast.eagerCount, 2);
  assert.equal(mobileFast.gridMaxDimension, 720);
  assert.equal(mobileFast.lightboxMaxDimension, 1440);
  assert.equal(mobileFast.preloadAdjacent, true);

  const mobileSaveData = getAdaptiveImageConfig({
    viewportWidth: 390,
    devicePixelRatio: 3,
    saveData: true,
    effectiveType: '3g',
  });
  assert.equal(mobileSaveData.isConstrainedNetwork, true);
  assert.equal(mobileSaveData.gridMaxDimension, 360);
  assert.equal(mobileSaveData.preloadAdjacent, false);
});

test('getAdjacentIndices wraps circularly across gallery bounds', () => {
  assert.deepEqual(getAdjacentIndices(0, 5), { prev: 4, next: 1 });
  assert.deepEqual(getAdjacentIndices(4, 5), { prev: 3, next: 0 });
  assert.deepEqual(getAdjacentIndices(0, 1), { prev: 0, next: 0 });
  assert.deepEqual(getAdjacentIndices(0, 0), { prev: -1, next: -1 });
});

test('filterPhotos filters cleanly by category', () => {
  const sample: PhotoWork[] = [
    {
      id: '1',
      title: 'A',
      category: 'Street',
      year: '2026',
      location: 'Tokyo',
      src: '/a.jpg',
      aspectRatio: '3:4',
      exif: { camera: 'Leica', lens: '35mm', focalLength: '35mm', aperture: 'f/2', shutter: '1/250s', iso: '400' },
    },
    {
      id: '2',
      title: 'B',
      category: 'Portrait',
      year: '2026',
      location: 'Milan',
      src: '/b.jpg',
      aspectRatio: '3:4',
      exif: { camera: 'Hasselblad', lens: '80mm', focalLength: '80mm', aperture: 'f/2.8', shutter: '1/500s', iso: '100' },
    },
  ];
  assert.equal(filterPhotos(sample, 'All').length, 2);
  assert.equal(filterPhotos(sample, 'Street').length, 1);
  assert.equal(filterPhotos(sample, 'Architecture').length, 0);
});

test('classifyTouchSwipe handles horizontal swipe, dismiss, and locked zoom', () => {
  assert.equal(classifyTouchSwipe(-90, 10, -0.3, false), 'next');
  assert.equal(classifyTouchSwipe(85, -12, 0.2, false), 'prev');
  assert.equal(classifyTouchSwipe(10, 110, 0, false), 'dismiss');
  assert.equal(classifyTouchSwipe(-120, 0, -0.8, true), 'none');
});
