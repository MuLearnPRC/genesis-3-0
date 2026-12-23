import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EDITION_GALLERY, type EditionGalleryAlbum, type GalleryPhotoSlot } from '../data/content';
import { RetroBadge } from './retro/RetroUI';
import { DashedFrame } from './retro/RetroPanel';
import './EditionGallery.css';

type GalleryFilter = 'all' | EditionGalleryAlbum['id'];

interface ActiveLightbox {
  albumTitle: string;
  photos: readonly GalleryPhotoSlot[];
  index: number;
}

export const EditionGallery: React.FC = () => {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightbox, setLightbox] = useState<ActiveLightbox | null>(null);

  const visibleAlbums =
    filter === 'all' ? EDITION_GALLERY : EDITION_GALLERY.filter((a) => a.id === filter);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const openPhoto = (album: EditionGalleryAlbum, photoId: string) => {
    const filledPhotos = album.photos.filter((p) => Boolean(p.src));
    const idx = filledPhotos.findIndex((p) => p.id === photoId);
    if (idx === -1) return;
    setLightbox({ albumTitle: album.title, photos: filledPhotos, index: idx });
  };

  const activePhoto = lightbox ? lightbox.photos[lightbox.index] : null;

  return (
    <div id="gallery" className="edition-gallery-block">
      <div className="retro-section-head gallery-head">
        <RetroBadge tone="yellow">Photo Archive</RetroBadge>
        <h3 className="retro-section-title is-cream gallery-title">Moments from Past Editions</h3>
        <p className="retro-section-lead on-bright">
          Snapshots from GENESIS 1.0 and GENESIS 2.0 at Providence College of Engineering.
        </p>
      </div>

      <div className="gallery-filter-row" role="group" aria-label="Filter gallery by edition">
        <button
          type="button"
          className={`gallery-filter-pill ${filter === 'all' ? 'is-active' : ''}`}
          aria-pressed={filter === 'all'}
          onClick={() => setFilter('all')}
        >
          All Editions
        </button>
        {EDITION_GALLERY.map((album) => (
          <button
            key={album.id}
            type="button"
            className={`gallery-filter-pill is-${album.tone} ${filter === album.id ? 'is-active' : ''}`}
            aria-pressed={filter === album.id}
            onClick={() => setFilter(album.id)}
          >
            {album.title}
          </button>
        ))}
      </div>

      <div key={filter} className="gallery-albums-stack">
        {visibleAlbums.map((album) => (
          <div key={album.id} className={`gallery-album-panel is-${album.tone}`}>
            <DashedFrame className="gallery-album-inner">
              <div className="gallery-album-header">
                <div className="gallery-album-meta">
                  <RetroBadge tone="dark">{album.badge}</RetroBadge>
                  <h4>{album.title}</h4>
                  <span className="gallery-album-stat mono-data">{album.summary}</span>
                </div>
                <span className="gallery-count-chip mono-data">
                  {(() => {
                    const filled = album.photos.filter((p) => Boolean(p.src)).length;
                    return filled === album.photos.length
                      ? `${filled} Photos`
                      : `${filled}/${album.photos.length} Photos`;
                  })()}
                </span>
              </div>

              <div className={`gallery-polaroid-grid is-${album.id}`}>
                {album.photos.map((slot) => {
                  const hasPhoto = Boolean(slot.src);
                  const cardContent = (
                    <>
                      <span className={`polaroid-tape is-${slot.tapeTone}`} aria-hidden="true" />
                      <div
                        className={`polaroid-frame ${hasPhoto ? 'has-photo' : 'is-empty'} ${
                          slot.fit === 'contain' ? 'is-contain' : ''
                        }`}
                      >
                        {hasPhoto ? (
                          <img
                            src={slot.src}
                            alt={slot.alt ?? `${album.title} ${slot.label}`}
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <div className="polaroid-placeholder">
                            <span className="polaroid-cam-disc" aria-hidden="true">
                              <Camera size={22} strokeWidth={2.4} />
                            </span>
                            <span className="polaroid-soon mono-data">Photo Coming Soon</span>
                          </div>
                        )}
                      </div>
                      <div className="polaroid-caption">
                        <span className="polaroid-slot mono-data">{slot.label}</span>
                        <span className="polaroid-tag">{album.title}</span>
                      </div>
                    </>
                  );

                  return hasPhoto ? (
                    <button
                      key={slot.id}
                      type="button"
                      className="polaroid-card is-interactive"
                      style={{ ['--polaroid-tilt' as string]: slot.tilt }}
                      onClick={() => openPhoto(album, slot.id)}
                      aria-label={`View ${album.title} ${slot.label}`}
                    >
                      {cardContent}
                    </button>
                  ) : (
                    <figure
                      key={slot.id}
                      className="polaroid-card"
                      style={{ ['--polaroid-tilt' as string]: slot.tilt }}
                    >
                      {cardContent}
                    </figure>
                  );
                })}
              </div>
            </DashedFrame>
          </div>
        ))}
      </div>

      {lightbox &&
        activePhoto &&
        createPortal(
          <div
            className="gallery-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${lightbox.albumTitle} photo viewer`}
            onClick={() => setLightbox(null)}
          >
            <div className="gallery-lightbox-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="gallery-lightbox-close"
                onClick={() => setLightbox(null)}
                aria-label="Close photo viewer"
              >
                <X size={20} strokeWidth={3} />
              </button>
              <div className="gallery-lightbox-media">
                <img
                  key={activePhoto.id}
                  className="gallery-lightbox-img"
                  src={activePhoto.src}
                  alt={activePhoto.alt ?? `${lightbox.albumTitle} ${activePhoto.label}`}
                />
              </div>
              <div className="gallery-lightbox-bar">
                <span className="mono-data">
                  {lightbox.albumTitle} · {activePhoto.label} ({lightbox.index + 1}/{lightbox.photos.length})
                </span>
                {lightbox.photos.length > 1 && (
                  <div className="gallery-lightbox-nav">
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
                            : null
                        )
                      }
                    >
                      <ChevronLeft size={18} strokeWidth={2.8} />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
                        )
                      }
                    >
                      <ChevronRight size={18} strokeWidth={2.8} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
