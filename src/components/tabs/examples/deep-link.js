/*
Tabs with hash syncing.

Set `id` and `syncHash` to support links like `#sdk-tabs-windows`.
*/
import React from 'react';
import Tabs from '../tabs';

const items = [
  { id: 'macos', label: 'macOS', content: <p>Run the macOS installer.</p> },
  {
    id: 'windows',
    label: 'Windows',
    content: <p>Run the Windows installer.</p>
  }
];

export default function DeepLink() {
  return <Tabs id="sdk-tabs" items={items} syncHash />;
}
