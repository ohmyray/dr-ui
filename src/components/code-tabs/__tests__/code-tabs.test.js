import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import CodeTabs from '../code-tabs';

const items = [
  {
    id: 'js',
    label: 'JavaScript',
    filename: 'index.js',
    language: 'javascript',
    code: 'import drUi from "@israyyo/dr-ui";'
  },
  {
    id: 'ts',
    label: 'TypeScript',
    language: 'typescript',
    code: 'import drUi from "@israyyo/dr-ui";'
  }
];

describe('code-tabs', () => {
  test('renders the first code example with its filename', () => {
    render(<CodeTabs items={items} />);

    expect(screen.getByText('index.js')).toBeTruthy();
    expect(screen.getByText('import drUi from "@israyyo/dr-ui";')).toBeTruthy();
    expect(
      screen.getByRole('button', { name: 'Copy code from index.js' })
    ).toBeTruthy();
  });

  test('switches code examples when another tab is selected', () => {
    const { container } = render(<CodeTabs items={items} />);

    fireEvent.focus(screen.getByRole('tab', { name: 'TypeScript' }));
    fireEvent.mouseDown(screen.getByRole('tab', { name: 'TypeScript' }), {
      button: 0
    });

    expect(container.querySelector('code.language-typescript')).toBeTruthy();
    expect(screen.queryByText('index.js')).toBeNull();
  });

  test('returns null for empty items', () => {
    const { container } = render(<CodeTabs items={[]} />);
    expect(container.firstChild).toBeNull();
  });
});
