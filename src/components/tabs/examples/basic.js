/*
Basic content tabs.

Use `Tabs` to organize related instructions or examples into switchable panels.
*/
import React from 'react';
import Tabs from '../tabs';

const items = [
  {
    id: 'mapbox-gl',
    label: 'Mapbox GL JS',
    content: (
      <p>Mapbox GL JS renders interactive maps in the browser with WebGL.</p>
    )
  },
  {
    id: 'maplibre',
    label: 'MapLibre',
    content: <p>MapLibre GL JS is an open-source fork of Mapbox GL JS.</p>
  },
  {
    id: 'legacy',
    label: 'Legacy (disabled)',
    disabled: true,
    content: <p>This panel cannot be selected.</p>
  }
];

export default function Basic() {
  return <Tabs items={items} />;
}
