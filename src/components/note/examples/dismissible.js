/*
Dismissible note with an action.

Set `dismissible` to let readers hide the note, and use `action` to add a
related link or button.
*/
import React from 'react';
import Note from '../note';

export default function Dismissible() {
  return (
    <Note theme="new" dismissible action={<a href="#components">Learn more</a>}>
      <p>This note can be dismissed and includes an action link.</p>
    </Note>
  );
}
