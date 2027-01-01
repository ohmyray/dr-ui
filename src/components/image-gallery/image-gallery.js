import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import Modal from '@israyyo/mr-ui/modal';

function clampIndex(index, length) {
  return ((index % length) + length) % length;
}

/**
 * A grid of images with optional lightbox zoom and gallery navigation.
 *
 * Use ImageGallery to show a set of screenshots or photos together. When
 * `zoomable` is enabled, clicking an image opens a modal preview with previous
 * and next controls and left/right arrow key navigation.
 */
export default function ImageGallery({
  images,
  columns = 3,
  gap = 12,
  zoomable = true,
  loading = 'lazy',
  className
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const count = images ? images.length : 0;
  const isOpen =
    zoomable && activeIndex !== null && activeIndex >= 0 && activeIndex < count;

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActiveIndex((current) => clampIndex(current + 1, count));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActiveIndex((current) => clampIndex(current - 1, count));
      }
    }

    // Capture on window so modal focus management cannot swallow arrow keys.
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [count, isOpen]);

  if (!images || images.length === 0) return null;

  const safeColumns = Math.min(4, Math.max(1, Number(columns) || 3));
  const activeImage = isOpen ? images[activeIndex] : null;

  function handleOpen(event) {
    setActiveIndex(Number(event.currentTarget.getAttribute('data-index')));
  }

  function closeModal() {
    setActiveIndex(null);
  }

  function showPrevious() {
    setActiveIndex((current) => clampIndex(current - 1, count));
  }

  function showNext() {
    setActiveIndex((current) => clampIndex(current + 1, count));
  }

  return (
    <>
      <div
        className={classnames('dr-ui--image-gallery mb18', className)}
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${safeColumns}, minmax(0, 1fr))`,
          gap
        }}
      >
        {images.map((image, index) => {
          const thumbnail = (
            <img
              className="dr-ui--image-gallery-image block w-full"
              src={image.thumbnail || image.src}
              alt={image.alt}
              loading={loading}
              style={{
                display: 'block',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                aspectRatio: image.aspectRatio || '4 / 3'
              }}
            />
          );
          return (
            <figure
              key={image.id || image.src || index}
              className="dr-ui--image-gallery-item"
              style={{ margin: 0 }}
            >
              {zoomable ? (
                <button
                  type="button"
                  className="dr-ui--image-gallery-trigger block w-full p0 border-0 bg-transparent"
                  onClick={handleOpen}
                  data-index={index}
                  aria-label={`Open image${image.alt ? `: ${image.alt}` : ''}`}
                  style={{
                    padding: 0,
                    border: 0,
                    background: 'transparent',
                    cursor: 'zoom-in',
                    borderRadius: 4,
                    overflow: 'hidden'
                  }}
                >
                  {thumbnail}
                </button>
              ) : (
                thumbnail
              )}
              {image.caption && (
                <figcaption className="dr-ui--image-gallery-caption txt-s color-gray mt6">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>
      {isOpen && (
        <Modal
          accessibleTitle={
            typeof activeImage.alt === 'string'
              ? activeImage.alt
              : 'Image preview'
          }
          accessibleDescription={
            typeof activeImage.caption === 'string'
              ? activeImage.caption
              : undefined
          }
          padding="none"
          margin="default"
          size="auto"
          onExit={closeModal}
          themeContent="dr-ui--image-gallery-modal"
        >
          <div
            className="dr-ui--image-gallery-modal-content"
            style={{
              position: 'relative',
              minWidth: 240,
              minHeight: 180,
              padding: 12,
              background: '#ffffff'
            }}
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              style={{
                display: 'block',
                maxWidth: '88vw',
                maxHeight: '78vh',
                width: 'auto',
                height: 'auto',
                margin: '0 auto'
              }}
            />
            {count > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={showPrevious}
                  className="dr-ui--image-gallery-prev btn btn--white round-full"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: 12,
                    transform: 'translateY(-50%)'
                  }}
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={showNext}
                  className="dr-ui--image-gallery-next btn btn--white round-full"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    right: 12,
                    transform: 'translateY(-50%)'
                  }}
                >
                  ›
                </button>
              </>
            )}
          </div>
          {(activeImage.caption || count > 1) && (
            <div
              className="dr-ui--image-gallery-modal-caption txt-s color-gray txt-center py6"
              style={{ background: '#ffffff' }}
            >
              {activeImage.caption && <span>{activeImage.caption}</span>}
              {count > 1 && (
                <span className="ml6" aria-live="polite">
                  {activeIndex + 1} / {count}
                </span>
              )}
            </div>
          )}
        </Modal>
      )}
    </>
  );
}

ImageGallery.propTypes = {
  /**
   * Each image is an object with the following properties:
   * - `id`: An optional unique string ID.
   * - `src` (required): The full-size image URL.
   * - `alt` (required): Alternative text for the image.
   * - `thumbnail`: An optional thumbnail URL. Defaults to `src`.
   * - `caption`: An optional caption displayed below the thumbnail.
   * - `aspectRatio`: Optional CSS aspect ratio for thumbnails, such as `16 / 9`.
   */
  images: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      src: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
      thumbnail: PropTypes.string,
      caption: PropTypes.node,
      aspectRatio: PropTypes.string
    })
  ).isRequired,
  /** The number of grid columns, from 1 to 4. */
  columns: PropTypes.number,
  /** The gap between grid items in pixels. */
  gap: PropTypes.number,
  /** Whether images open in a modal lightbox. */
  zoomable: PropTypes.bool,
  /** The image loading strategy. */
  loading: PropTypes.oneOf(['eager', 'lazy']),
  /** Additional class names for the grid container. */
  className: PropTypes.string
};
