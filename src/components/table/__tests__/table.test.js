import React from 'react';
import { render, screen } from '@testing-library/react';
import Table from '../table';

const columns = [
  { key: 'name', header: 'Name' },
  {
    key: 'status',
    header: 'Status',
    align: 'right',
    render: (row) => <span>{row.status.toUpperCase()}</span>
  }
];

describe('table', () => {
  test('renders columns, rows, and caption', () => {
    render(
      <Table
        caption="Component status"
        columns={columns}
        rows={[
          { id: 'tabs', name: 'Tabs', status: 'ready' },
          { id: 'steps', name: 'Steps', status: 'ready' }
        ]}
        rowKey="id"
      />
    );

    expect(screen.getByText('Component status')).toBeTruthy();
    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeTruthy();
    expect(screen.getByText('Tabs')).toBeTruthy();
    expect(screen.getAllByText('READY')).toHaveLength(2);
  });

  test('renders an empty message when there are no rows', () => {
    render(
      <Table columns={columns} rows={[]} emptyMessage="Nothing to show" />
    );
    expect(screen.getByText('Nothing to show')).toBeTruthy();
  });
});
