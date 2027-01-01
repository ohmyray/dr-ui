/*
Basic keyboard keys.

Use `Kbd` to render keyboard shortcuts in prose.
*/
import React from 'react';
import Kbd from '../kbd';

export default function Basic() {
  return (
    <div className="prose">
      <p>
        Press <Kbd keys={['Shift', '?']} /> to open the keyboard shortcuts.
      </p>
      <p>
        Search the page with <Kbd keys={['Ctrl', 'K']} /> or{' '}
        <Kbd keys={['Command', 'K']} />.
      </p>
    </div>
  );
}
