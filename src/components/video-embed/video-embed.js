import React, { useState } from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';

function getEmbedUrl(provider, id, privacyEnhanced, start) {
  const params = [];
  if (start) params.push(`start=${start}`);
  if (provider === 'youtube') {
    if (privacyEnhanced) {
      params.push('rel=0');
      return `https://www.youtube-nocookie.com/embed/${id}${
        params.length ? `?${params.join('&')}` : ''
      }`;
    }
    return `https://www.youtube.com/embed/${id}${
      params.length ? `?${params.join('&')}` : ''
    }`;
  }
  if (provider === 'vimeo') {
    if (privacyEnhanced) params.push('dnt=1');
    return `https://player.vimeo.com/video/${id}${
      params.length ? `?${params.join('&')}` : ''
    }`;
  }
  return '';
}

function getPoster(provider, id, poster) {
  if (poster) return poster;
  if (provider === 'youtube')
    return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  return undefined;
}

/**
 * Load a YouTube or Vimeo video after the reader clicks a poster.
 *
 * The iframe is only created after interaction, which avoids loading third-party
 * player scripts on page load. Use Video for self-hosted HTML5 videos.
 */
export default function VideoEmbed({
  provider = 'youtube',
  id,
  title,
  caption,
  poster,
  start,
  privacyEnhanced = false,
  aspectRatio = '16 / 9',
  className
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  function handlePlay() {
    setIsPlaying(true);
  }

  const posterSrc = getPoster(provider, id, poster);
  const embedUrl = getEmbedUrl(provider, id, privacyEnhanced, start);

  return (
    <div className={classnames('dr-ui--video-embed mb18', className)}>
      <div
        className="dr-ui--video-embed-frame relative overflow-hidden round bg-gray-dark"
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio,
          overflow: 'hidden',
          background: '#23262d'
        }}
      >
        {isPlaying ? (
          <iframe
            className="dr-ui--video-embed-iframe"
            src={embedUrl}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              border: 0
            }}
          />
        ) : (
          <button
            type="button"
            className="dr-ui--video-embed-play w-full h-full block cursor-pointer"
            onClick={handlePlay}
            aria-label={`Play video: ${title}`}
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
              width: '100%',
              height: '100%',
              padding: 0,
              border: 0,
              backgroundImage: posterSrc ? `url(${posterSrc})` : undefined,
              backgroundColor: '#23262d',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              cursor: 'pointer'
            }}
          >
            <span
              aria-hidden="true"
              className="flex flex--center-main flex--center-cross bg-darken75 color-white txt-l round-full"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: 64,
                height: 64,
                marginTop: -32,
                marginLeft: -32
              }}
            >
              ▶
            </span>
          </button>
        )}
      </div>
      {caption && <div className="txt-s color-gray mt6">{caption}</div>}
    </div>
  );
}

VideoEmbed.propTypes = {
  /** The video provider. */
  provider: PropTypes.oneOf(['youtube', 'vimeo']),
  /** The YouTube or Vimeo video ID. */
  id: PropTypes.string.isRequired,
  /** The accessible video title. */
  title: PropTypes.string.isRequired,
  /** An optional caption displayed below the video. */
  caption: PropTypes.node,
  /** An optional custom poster image URL. */
  poster: PropTypes.string,
  /** Optional start time in seconds. */
  start: PropTypes.number,
  /** Use the provider's privacy-enhanced embed URL. */
  privacyEnhanced: PropTypes.bool,
  /** CSS aspect ratio for the video frame. */
  aspectRatio: PropTypes.string,
  /** Additional class names for the wrapper. */
  className: PropTypes.string
};
