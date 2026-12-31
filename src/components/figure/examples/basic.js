/*
Basic figure.

Use `Figure` for documentation images with an optional caption and credit.
*/
import React from 'react';
import Figure from '../figure';

export default function Basic() {
  return (
    <Figure
      src="../files/simple-map.png"
      alt="A simple map"
      caption="A screenshot of a simple map."
      credit="Mapbox"
      width={600}
      height={400}
    />
  );
}
