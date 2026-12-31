/*
Basic image comparison.

Drag the divider or use the arrow keys while the comparison is focused to
reveal the after image.
*/
import React from 'react';
import ImageCompare from '../image-compare';

export default function Basic() {
  return (
    <ImageCompare
      before={{
        src: '../files/simple-map.png',
        alt: 'Map before styling',
        label: 'Before'
      }}
      after={{
        src: '../files/simple-map.png',
        alt: 'Map after styling',
        label: 'After'
      }}
      caption="Drag the divider to compare the two map images."
    />
  );
}
