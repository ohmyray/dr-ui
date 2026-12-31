import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Note from '../note';

describe('note actions', () => {
  test('renders an action link', () => {
    render(
      <Note action={<a href="#more">Learn more</a>}>
        <p>Note content</p>
      </Note>
    );
    expect(screen.getByRole('link', { name: 'Learn more' })).toBeTruthy();
  });

  test('dismisses the note and calls onDismiss', () => {
    const onDismiss = jest.fn();
    const { container } = render(
      <Note theme="new" dismissible onDismiss={onDismiss}>
        <p>Dismissible content</p>
      </Note>
    );

    const dismiss = screen.getByRole('button', { name: 'Dismiss' });
    fireEvent.click(dismiss);
    expect(onDismiss).toHaveBeenCalled();
    expect(container.firstChild).toBeNull();
  });
});
