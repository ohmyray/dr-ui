/*
Timeline with custom content.

Each timeline item can include custom content below its description.
*/
import React from 'react';
import Timeline from '../timeline';

const items = [
  {
    id: 'beta',
    date: 'October 2026',
    title: 'Beta release',
    description: 'Try the new components before the stable release.',
    tone: 'warning',
    content: <a href="/docs/changelog">Read the beta notes</a>
  },
  {
    id: 'stable',
    date: 'December 2026',
    title: 'Stable release',
    description: 'The components are now available on npm.',
    tone: 'success'
  }
];

export default function WithContent() {
  return <Timeline items={items} />;
}
