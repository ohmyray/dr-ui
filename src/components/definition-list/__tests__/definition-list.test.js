import React from 'react';
import { render, screen } from '@testing-library/react';
import DefinitionList from '../definition-list';

const items = [
  { id: 'bearing', term: 'bearing', description: 'The north-south angle.' },
  { id: 'pitch', term: 'pitch', description: 'The angle toward the horizon.' }
];

describe('definition-list', () => {
  test('renders terms and descriptions as a semantic description list', () => {
    const { container } = render(<DefinitionList items={items} />);

    expect(container.querySelector('dl')).toBeTruthy();
    expect(screen.getAllByRole('term')).toHaveLength(2);
    expect(screen.getAllByRole('definition')).toHaveLength(2);
    expect(screen.getByText('pitch')).toBeTruthy();
    expect(screen.getByText('The angle toward the horizon.')).toBeTruthy();
  });

  test('supports inline layout and returns null for empty items', () => {
    const { container } = render(
      <DefinitionList items={items} layout="inline" />
    );

    expect(
      container.querySelector('.dr-ui--definition-list--inline')
    ).toBeTruthy();
    const { container: empty } = render(<DefinitionList items={[]} />);
    expect(empty.firstChild).toBeNull();
  });
});
