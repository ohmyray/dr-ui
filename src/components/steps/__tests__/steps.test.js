import React from 'react';
import { render, screen } from '@testing-library/react';
import Steps from '../steps';

const steps = [
  {
    id: 'first',
    title: 'First step',
    description: 'Do the first thing.',
    content: <div>First step content</div>
  },
  {
    id: 'second',
    title: 'Second step',
    description: 'Do the second thing.'
  },
  {
    title: 'Third step'
  }
];

describe('steps', () => {
  test('renders an ordered list of numbered steps', () => {
    const { container } = render(<Steps steps={steps} />);
    const list = container.querySelector('ol');
    const listItems = container.querySelectorAll('li');

    expect(list).toBeTruthy();
    expect(listItems).toHaveLength(3);
    expect(screen.getByText('First step')).toBeTruthy();
    expect(screen.getByText('Do the first thing.')).toBeTruthy();
    expect(screen.getByText('First step content')).toBeTruthy();
    expect(screen.getByText('Second step')).toBeTruthy();
    expect(screen.getByText('Third step')).toBeTruthy();
    const numbers = container.querySelectorAll('.dr-ui--step-number');
    expect(numbers[0].textContent).toBe('1');
    expect(numbers[1].textContent).toBe('2');
    expect(numbers[2].textContent).toBe('3');
  });

  test('renders nothing when steps are empty', () => {
    const { container } = render(<Steps steps={[]} />);
    expect(container.firstChild).toBeNull();
  });
});
