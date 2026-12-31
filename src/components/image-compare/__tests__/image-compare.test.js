import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import ImageCompare from '../image-compare';

const before = {
  src: 'https://example.com/before.png',
  alt: 'Before image',
  label: 'Before'
};
const after = {
  src: 'https://example.com/after.png',
  alt: 'After image',
  label: 'After'
};

describe('image-compare', () => {
  test('renders both images, labels, and caption', () => {
    render(
      <ImageCompare
        before={before}
        after={after}
        caption="Compare the renders"
      />
    );

    expect(screen.getByRole('img', { name: 'Before image' })).toBeTruthy();
    expect(screen.getByRole('img', { name: 'After image' })).toBeTruthy();
    expect(screen.getAllByText('Before')).toHaveLength(1);
    expect(screen.getAllByText('After')).toHaveLength(1);
    expect(screen.getByText('Compare the renders')).toBeTruthy();
  });

  test('updates the comparison position with the range input', () => {
    const onChange = jest.fn();
    render(<ImageCompare before={before} after={after} onChange={onChange} />);
    const range = screen.getByRole('slider', {
      name: 'Compare Before and After'
    });

    expect(range.value).toBe('50');
    fireEvent.change(range, { target: { value: '75' } });
    expect(onChange).toHaveBeenCalledWith(75);
  });

  test('supports controlled position', () => {
    render(<ImageCompare before={before} after={after} value={25} />);
    expect(
      screen.getByRole('slider', { name: 'Compare Before and After' }).value
    ).toBe('25');
  });
});
