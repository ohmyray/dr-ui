/*
Basic code tabs.

Use `CodeTabs` to show the same example in multiple languages. Each tab can
include a filename and a copy button.
*/
import React from 'react';
import CodeTabs from '../code-tabs';

const items = [
  {
    id: 'javascript',
    label: 'JavaScript',
    filename: 'map.js',
    language: 'javascript',
    code: `import mapboxgl from 'mapbox-gl';`
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    language: 'typescript',
    code: `import mapboxgl from 'mapbox-gl';`
  }
];

export default function Basic() {
  return <CodeTabs items={items} />;
}
