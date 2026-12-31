/*
Basic table.

Use `Table` for structured reference content with accessible column headers.
*/
import React from 'react';
import Table from '../table';

const columns = [
  { key: 'name', header: 'Option' },
  { key: 'type', header: 'Type' },
  { key: 'default', header: 'Default', align: 'center' },
  {
    key: 'description',
    header: 'Description'
  }
];

const rows = [
  {
    id: 'zoom',
    name: 'zoom',
    type: 'number',
    default: '0',
    description: 'The initial zoom level of the map.'
  },
  {
    id: 'center',
    name: 'center',
    type: 'array',
    default: '[0, 0]',
    description: 'The initial longitude and latitude center of the map.'
  },
  {
    id: 'bearing',
    name: 'bearing',
    type: 'number',
    default: '0',
    description: 'The initial bearing in degrees.'
  }
];

export default function Basic() {
  return (
    <Table
      caption="Map constructor options"
      columns={columns}
      rows={rows}
      rowKey="id"
    />
  );
}
