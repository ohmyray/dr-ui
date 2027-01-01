/*
Inline definition list.

Set `layout="inline"` to place terms and descriptions side by side.
*/
import React from 'react';
import DefinitionList from '../definition-list';

const items = [
  { id: 'format', term: 'Format', description: 'MBTiles and PMTiles' },
  { id: 'license', term: 'License', description: 'CC BY 4.0' },
  { id: 'updated', term: 'Updated', description: 'January 1, 2027' }
];

export default function Inline() {
  return <DefinitionList items={items} layout="inline" />;
}
