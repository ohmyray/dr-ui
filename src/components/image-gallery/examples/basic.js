/*
Basic image gallery.

Use `ImageGallery` to display multiple images in a grid. Clicking an image
opens a lightbox with previous and next controls.
*/
import React from 'react';
import ImageGallery from '../image-gallery';

const images = [
  {
    src: '../files/simple-map.png',
    alt: 'A simple map',
    caption: 'A simple map'
  },
  {
    src: '../files/shop-15.png',
    alt: 'Map with shop markers',
    caption: 'Map with shop markers'
  },
  {
    src: '../files/browser-example.png',
    alt: 'Browser example',
    caption: 'A browser example'
  }
];

export default function Basic() {
  return <ImageGallery images={images} />;
}
