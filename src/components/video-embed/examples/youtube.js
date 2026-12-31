/*
YouTube embed.

The player iframe is only loaded after the reader clicks the poster.
*/
import React from 'react';
import VideoEmbed from '../video-embed';

export default function YouTubeEmbed() {
  return (
    <VideoEmbed
      provider="youtube"
      id="Ldw3mFGyjDE"
      title="Mapbox video"
      caption="Click the poster to load the YouTube player."
    />
  );
}
