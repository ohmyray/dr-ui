/*
Basic timeline.

Use `Timeline` to present dated events such as releases or project milestones.
*/
import React from 'react';
import Timeline from '../timeline';

const items = [
  {
    id: 'start',
    date: 'January 2026',
    title: 'Project started',
    description: 'The first component library release.'
  },
  {
    id: 'v2',
    date: 'June 2026',
    title: 'Version 2.0',
    description: 'Added documentation search and feedback components.',
    tone: 'success'
  },
  {
    id: 'v3',
    date: 'December 2026',
    title: 'React 19 upgrade',
    description: 'Moved to React 19 and modern testing tools.'
  }
];

export default function Basic() {
  return <Timeline items={items} />;
}
