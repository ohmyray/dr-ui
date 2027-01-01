import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import ImageGallery from '../image-gallery';

const images = [
  {
    id: 'one',
    src: 'https://example.com/one.png',
    alt: 'First image',
    caption: 'First caption'
  },
  {
    id: 'two',
    src: 'https://example.com/two.png',
    alt: 'Second image',
    caption: 'Second caption'
  },
  {
    id: 'three',
    src: 'https://example.com/three.png',
    alt: 'Third image'
  }
];

beforeAll(() => {
  global.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe('image-gallery', () => {
  test('renders a grid of images with captions', () => {
    render(<ImageGallery images={images} />);

    expect(screen.getAllByRole('img')).toHaveLength(3);
    expect(screen.getByText('First caption')).toBeTruthy();
    expect(screen.getByText('Second caption')).toBeTruthy();
  });

  test('opens a lightbox and navigates between images', () => {
    render(<ImageGallery images={images} />);

    fireEvent.click(
      screen.getByRole('button', { name: 'Open image: First image' })
    );
    const dialog = screen.getByRole('dialog');
    expect(
      within(dialog).getByRole('img', { name: 'First image' })
    ).toBeTruthy();
    expect(screen.getByText('1 / 3')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Next image' }));
    expect(
      within(dialog).getByRole('img', { name: 'Second image' })
    ).toBeTruthy();
    expect(screen.getByText('2 / 3')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Previous image' }));
    fireEvent.click(screen.getByRole('button', { name: 'Previous image' }));
    expect(
      within(dialog).getByRole('img', { name: 'Third image' })
    ).toBeTruthy();
    expect(screen.getByText('3 / 3')).toBeTruthy();
  });

  test('handles arrow keys even when a child stops event propagation', () => {
    render(<ImageGallery images={images} />);

    fireEvent.click(
      screen.getByRole('button', { name: 'Open image: First image' })
    );
    const dialog = screen.getByRole('dialog');
    dialog.addEventListener('keydown', (event) => event.stopPropagation());
    fireEvent.keyDown(dialog, { key: 'ArrowRight' });
    expect(
      within(dialog).getByRole('img', { name: 'Second image' })
    ).toBeTruthy();
    expect(screen.getByText('2 / 3')).toBeTruthy();
  });

  test('does not render zoom buttons when zoomable is false', () => {
    render(<ImageGallery images={images} zoomable={false} />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});
