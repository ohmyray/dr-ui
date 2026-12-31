/*
Zoomable figure.

Set `zoomable` to let readers click the image to open a larger preview.
*/
import React from 'react';
import Figure from '../figure';

export default function Zoomable() {
  return (
    <Figure
      src="../files/simple-map.png"
      alt="A simple map"
      caption="Click the image to zoom in."
      credit="Mapbox"
      zoomable
    />
  );
}
