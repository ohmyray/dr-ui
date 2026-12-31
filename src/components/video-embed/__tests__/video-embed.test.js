import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import VideoEmbed from '../video-embed';

describe('video-embed', () => {
  test('loads the YouTube iframe only after clicking play', () => {
    const { container } = render(
      <VideoEmbed
        provider="youtube"
        id="abc123"
        title="Mapbox video"
        caption="Video caption"
      />
    );

    expect(container.querySelector('iframe')).toBeNull();
    const play = screen.getByRole('button', {
      name: 'Play video: Mapbox video'
    });
    fireEvent.click(play);

    const iframe = container.querySelector('iframe');
    expect(iframe).toBeTruthy();
    expect(iframe.getAttribute('src')).toBe(
      'https://www.youtube.com/embed/abc123'
    );
    expect(iframe.getAttribute('title')).toBe('Mapbox video');
    expect(screen.getByText('Video caption')).toBeTruthy();
  });

  test('uses privacy-enhanced URLs when enabled', () => {
    const { container } = render(
      <VideoEmbed
        provider="youtube"
        id="abc123"
        title="Private video"
        privacyEnhanced
        start={30}
      />
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Play video: Private video' })
    );
    expect(container.querySelector('iframe').getAttribute('src')).toBe(
      'https://www.youtube-nocookie.com/embed/abc123?start=30&rel=0'
    );
  });

  test('renders a Vimeo player', () => {
    const { container } = render(
      <VideoEmbed
        provider="vimeo"
        id="76979871"
        title="Vimeo video"
        privacyEnhanced
        poster="https://example.com/poster.jpg"
      />
    );

    expect(container.querySelector('iframe')).toBeNull();
    fireEvent.click(
      screen.getByRole('button', { name: 'Play video: Vimeo video' })
    );
    expect(container.querySelector('iframe').getAttribute('src')).toBe(
      'https://player.vimeo.com/video/76979871?dnt=1'
    );
  });
});
