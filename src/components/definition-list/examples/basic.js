/*
Basic definition list.

Use `DefinitionList` for term and description pairs such as API metadata or
glossary entries.
*/
import React from 'react';
import DefinitionList from '../definition-list';

const items = [
  {
    id: 'bearing',
    term: 'bearing',
    description: 'The compass direction the map is facing, in degrees.'
  },
  {
    id: 'pitch',
    term: 'pitch',
    description: 'The angle of the map toward the horizon, from 0 to 60.'
  },
  {
    id: 'zoom',
    term: 'zoom',
    description: 'The current zoom level of the map.'
  }
];

export default function Basic() {
  return <DefinitionList items={items} />;
}
