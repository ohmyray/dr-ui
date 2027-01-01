import React from 'react';
import { render, screen } from '@testing-library/react';
import Quote from '../quote';

describe('quote', () => {
  test('renders quoted content with attribution and source', () => {
    const { container } = render(
      <Quote attribution="Jane Doe" source="Mapping Handbook">
        Maps are models of the world.
      </Quote>
    );

    expect(container.querySelector('blockquote')).toBeTruthy();
    expect(screen.getByText('Maps are models of the world.')).toBeTruthy();
    expect(screen.getByText('— Jane Doe')).toBeTruthy();
    expect(screen.getByText('Mapping Handbook').tagName).toBe('CITE');
  });

  test('omits the footer when there is no attribution or source', () => {
    const { container } = render(<Quote>A simple quote.</Quote>);
    expect(container.querySelector('footer')).toBeNull();
  });
});
