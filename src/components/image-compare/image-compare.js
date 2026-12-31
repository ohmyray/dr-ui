import React, { useState } from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';

function clamp(value) {
  const number = Number(value);
  if (number !== number) return 50;
  return Math.min(100, Math.max(0, number));
}

/**
 * Compare two images with a draggable divider.
 *
 * Use ImageCompare to show before/after map renders, style changes, or version
 * differences. The comparison position is also controllable with the keyboard.
 */
export default function ImageCompare({
  before,
  after,
  caption,
  value,
  defaultValue = 50,
  onChange,
  objectFit = 'cover',
  loading = 'lazy',
  className
}) {
  const isControlled = value !== undefined;
  const [internalPosition, setInternalPosition] = useState(clamp(defaultValue));
  const position = clamp(isControlled ? value : internalPosition);
  const beforeLabel = before.label || 'Before';
  const afterLabel = after.label || 'After';

  function handleChange(event) {
    const nextPosition = clamp(event.target.value);
    if (!isControlled) setInternalPosition(nextPosition);
    if (onChange) onChange(nextPosition);
  }

  return (
    <figure className={classnames('dr-ui--image-compare mb18', className)}>
      <div
        className="dr-ui--image-compare-stage relative overflow-hidden round"
        style={{ position: 'relative', overflow: 'hidden' }}
      >
        <img
          className="dr-ui--image-compare-before block w-full"
          src={before.src}
          alt={before.alt}
          loading={loading}
          draggable={false}
          style={{ display: 'block', width: '100%', height: 'auto' }}
        />
        <img
          className="dr-ui--image-compare-after"
          src={after.src}
          alt={after.alt}
          loading={loading}
          draggable={false}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit,
            clipPath: `inset(0 0 0 ${position}%)`,
            WebkitClipPath: `inset(0 0 0 ${position}%)`
          }}
        />
        {before.label || after.label ? (
          <>
            {before.label && (
              <span
                className="dr-ui--image-compare-label bg-darken75 color-white txt-s px6 py3 round"
                style={{
                  position: 'absolute',
                  top: 8,
                  left: 8,
                  zIndex: 2,
                  pointerEvents: 'none'
                }}
              >
                {beforeLabel}
              </span>
            )}
            {after.label && (
              <span
                className="dr-ui--image-compare-label bg-darken75 color-white txt-s px6 py3 round"
                style={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  zIndex: 2,
                  pointerEvents: 'none'
                }}
              >
                {afterLabel}
              </span>
            )}
          </>
        ) : null}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${position}%`,
            width: 2,
            marginLeft: -1,
            background: '#ffffff',
            boxShadow: '0 0 4px rgba(0, 0, 0, 0.4)',
            zIndex: 2,
            pointerEvents: 'none'
          }}
        />
        <span
          aria-hidden="true"
          className="flex flex--center-main flex--center-cross bg-white color-gray-dark txt-bold round-full"
          style={{
            position: 'absolute',
            top: '50%',
            left: `${position}%`,
            width: 32,
            height: 32,
            marginTop: -16,
            marginLeft: -16,
            boxShadow: '0 0 4px rgba(0, 0, 0, 0.4)',
            zIndex: 2,
            pointerEvents: 'none'
          }}
        >
          ↔
        </span>
        <input
          className="dr-ui--image-compare-range"
          type="range"
          min="0"
          max="100"
          step="1"
          value={position}
          onChange={handleChange}
          aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            margin: 0,
            opacity: 0,
            cursor: 'ew-resize',
            zIndex: 3
          }}
        />
      </div>
      {caption && (
        <figcaption className="txt-s color-gray mt6">{caption}</figcaption>
      )}
    </figure>
  );
}

ImageCompare.propTypes = {
  /** The image shown on the left side of the comparison. */
  before: PropTypes.shape({
    src: PropTypes.string.isRequired,
    alt: PropTypes.string.isRequired,
    label: PropTypes.node
  }).isRequired,
  /** The image shown on the right side of the comparison. */
  after: PropTypes.shape({
    src: PropTypes.string.isRequired,
    alt: PropTypes.string.isRequired,
    label: PropTypes.node
  }).isRequired,
  /** An optional caption displayed below the comparison. */
  caption: PropTypes.node,
  /** Controlled comparison position from 0 to 100. */
  value: PropTypes.number,
  /** Initial comparison position from 0 to 100 when uncontrolled. */
  defaultValue: PropTypes.number,
  /** Called with the new comparison position. */
  onChange: PropTypes.func,
  /** Object-fit behavior for the after image. */
  objectFit: PropTypes.oneOf(['cover', 'contain', 'fill']),
  /** Image loading strategy. */
  loading: PropTypes.oneOf(['eager', 'lazy']),
  /** Additional class names for the figure container. */
  className: PropTypes.string
};
