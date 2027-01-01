/*
Gallery without zoom.

Set `zoomable={false}` to render a simple image grid.
*/
import React from 'react';
import ImageGallery from '../image-gallery';

const images = [
  {
    src: '../files/ios-horizontal.png',
    alt: 'Horizontal phone screenshot',
    caption: 'Landscape'
  },
  {
    src: '../files/ios-vertical.png',
    alt: 'Vertical phone screenshot',
    caption: 'Portrait'
  }
];

export default function GridOnly() {
  return <ImageGallery images={images} columns={2} zoomable={false} />;
}
