import React, { useState } from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import Modal from '@israyyo/mr-ui/modal';

/**
 * A figure with an image, optional caption and credit, and optional zoom.
 *
 * Use Figure for general documentation images and screenshots. For specialized
 * illustration components, see BookImage, ExampleImage, and the other image
 * components.
 */
export default function Figure({
  src,
  alt,
  caption,
  credit,
  width,
  height,
  loading = 'lazy',
  zoomable = false,
  className
}) {
  const [isZoomed, setIsZoomed] = useState(false);

  function openZoom() {
    setIsZoomed(true);
  }

  function closeZoom() {
    setIsZoomed(false);
  }
  const image = (
    <img
      className="dr-ui--figure-image block"
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
    />
  );

  return (
    <figure className={classnames('dr-ui--figure mb18', className)}>
      {zoomable ? (
        <button
          type="button"
          className="dr-ui--figure-zoom block w-full p0 border-0 bg-transparent"
          onClick={openZoom}
          aria-label={`Zoom image${alt ? `: ${alt}` : ''}`}
          style={{
            padding: 0,
            border: 0,
            background: 'transparent',
            cursor: 'zoom-in'
          }}
        >
          {image}
        </button>
      ) : (
        image
      )}
      {(caption || credit) && (
        <figcaption className="txt-s color-gray mt6">
          {caption && <div className="dr-ui--figure-caption">{caption}</div>}
          {credit && (
            <div className="dr-ui--figure-credit color-gray-light mt3">
              {credit}
            </div>
          )}
        </figcaption>
      )}
      {zoomable && isZoomed && (
        <Modal
          accessibleTitle={alt || 'Image preview'}
          accessibleDescription={
            typeof caption === 'string' ? caption : undefined
          }
          padding="none"
          margin="default"
          size="auto"
          onExit={closeZoom}
          themeContent="dr-ui--figure-modal"
        >
          <img
            src={src}
            alt={alt}
            style={{
              display: 'block',
              maxWidth: '90vw',
              maxHeight: '85vh',
              width: 'auto',
              height: 'auto'
            }}
          />
        </Modal>
      )}
    </figure>
  );
}

Figure.propTypes = {
  /** The image URL. */
  src: PropTypes.string.isRequired,
  /** Alternative text for the image. */
  alt: PropTypes.string.isRequired,
  /** An optional caption displayed below the image. */
  caption: PropTypes.node,
  /** Optional attribution or source credit displayed below the image. */
  credit: PropTypes.node,
  /** Optional intrinsic image width. */
  width: PropTypes.number,
  /** Optional intrinsic image height. */
  height: PropTypes.number,
  /** The image loading strategy. Defaults to lazy loading. */
  loading: PropTypes.oneOf(['eager', 'lazy']),
  /** Whether clicking the image opens a larger preview modal. */
  zoomable: PropTypes.bool,
  /** Additional class names for the figure container. */
  className: PropTypes.string
};
