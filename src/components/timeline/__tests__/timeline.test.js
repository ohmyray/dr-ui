import React from 'react';
import { render, screen } from '@testing-library/react';
import Timeline from '../timeline';

const items = [
  {
    id: 'one',
    date: 'January 2026',
    title: 'Project started',
    description: 'Initial release.'
  },
  {
    id: 'two',
    date: 'June 2026',
    title: 'Version 2',
    description: 'Added new components.',
    tone: 'success'
  }
];

describe('timeline', () => {
  test('renders dated events in order with markers', () => {
    const { container } = render(<Timeline items={items} />);

    expect(container.querySelectorAll('ol > li')).toHaveLength(2);
    expect(screen.getByText('January 2026')).toBeTruthy();
    expect(screen.getByText('Project started')).toBeTruthy();
    expect(screen.getByText('Version 2')).toBeTruthy();
    expect(
      container.querySelector('.dr-ui--timeline-marker--success')
    ).toBeTruthy();
    expect(container.querySelectorAll('.dr-ui--timeline-line')).toHaveLength(1);
  });

  test('returns null for empty items', () => {
    const { container } = render(<Timeline items={[]} />);
    expect(container.firstChild).toBeNull();
  });
});
