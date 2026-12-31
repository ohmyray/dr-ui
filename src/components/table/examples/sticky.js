/*
Sticky header table.

Set `stickyHeader` to keep the column headings visible while scrolling.
`render` can be used to customize individual cells.
*/
import React from 'react';
import Table from '../table';

const columns = [
  { key: 'feature', header: 'Feature' },
  {
    key: 'status',
    header: 'Status',
    render: (row) => <strong>{row.status}</strong>
  },
  { key: 'notes', header: 'Notes', align: 'right' }
];

const rows = [
  {
    id: 'tabs',
    feature: 'Tabs',
    status: 'Supported',
    notes: 'Content tabs with hash syncing.'
  },
  {
    id: 'accordion',
    feature: 'Accordion',
    status: 'Supported',
    notes: 'Single and multiple open sections.'
  }
];

export default function Sticky() {
  return (
    <Table
      columns={columns}
      rows={rows}
      rowKey="id"
      stickyHeader
      caption="Component status"
    />
  );
}
