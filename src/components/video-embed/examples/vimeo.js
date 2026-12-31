/*
Vimeo embed.

Use `privacyEnhanced` to request the provider's privacy-enhanced player.
*/
import React from 'react';
import VideoEmbed from '../video-embed';

export default function VimeoEmbed() {
  return (
    <VideoEmbed
      provider="vimeo"
      id="76979871"
      title="Vimeo example"
      privacyEnhanced
      caption="Click the poster to load the Vimeo player."
    />
  );
}
