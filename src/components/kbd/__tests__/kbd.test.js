import React from 'react';
import { render, screen } from '@testing-library/react';
import Kbd from '../kbd';

describe('kbd', () => {
  test('renders each key and the separator', () => {
    const { container } = render(<Kbd keys={['Shift', '?']} />);

    const keys = container.querySelectorAll('kbd');
    expect(keys).toHaveLength(2);
    expect(screen.getByText('Shift')).toBeTruthy();
    expect(screen.getByText('?')).toBeTruthy();
    expect(screen.getByText('+')).toBeTruthy();
  });

  test('supports a custom separator and returns null when empty', () => {
    render(<Kbd keys={['Ctrl', 'K']} separator="/" />);
    expect(screen.getByText('/')).toBeTruthy();

    const { container } = render(<Kbd keys={[]} />);
    expect(container.firstChild).toBeNull();
  });
});
