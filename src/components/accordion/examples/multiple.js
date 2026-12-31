/*
Multiple open sections.

Set `allowMultiple` to let readers expand more than one section at a time.
*/
import React from 'react';
import Accordion from '../accordion';

const items = [
  {
    id: 'api-key',
    title: 'Create an API key',
    content: <p>Create a new API key in your account dashboard.</p>
  },
  {
    id: 'install',
    title: 'Install the package',
    content: <p>Install the package with your preferred package manager.</p>
  },
  {
    id: 'first-map',
    title: 'Render your first map',
    content: <p>Add a map container and initialize the map instance.</p>
  }
];

export default function Multiple() {
  return (
    <Accordion
      items={items}
      defaultOpen={['api-key', 'install']}
      allowMultiple
    />
  );
}
