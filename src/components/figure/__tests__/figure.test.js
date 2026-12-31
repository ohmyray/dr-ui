import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Figure from '../figure';

beforeAll(() => {
  global.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe('figure', () => {
  test('renders an image with caption and credit', () => {
    const { container } = render(
      <Figure
        src="https://example.com/map.png"
        alt="Example map"
        caption="A caption"
        credit="Mapbox"
      />
    );

    const image = screen.getByRole('img', { name: 'Example map' });
    expect(image.getAttribute('src')).toBe('https://example.com/map.png');
    expect(image.getAttribute('loading')).toBe('lazy');
    expect(screen.getByText('A caption')).toBeTruthy();
    expect(screen.getByText('Mapbox')).toBeTruthy();
    expect(container.querySelector('figcaption')).toBeTruthy();
  });

  test('opens a zoom modal when zoomable', () => {
    render(
      <Figure
        src="https://example.com/map.png"
        alt="Example map"
        caption="A caption"
        zoomable
      />
    );

    const zoomButton = screen.getByRole('button', {
      name: 'Zoom image: Example map'
    });
    fireEvent.click(zoomButton);

    expect(screen.getByRole('dialog')).toBeTruthy();
    expect(screen.getByLabelText('Close')).toBeTruthy();
  });
});
