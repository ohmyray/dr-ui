import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Accordion from '../accordion';

const items = [
  {
    id: 'one',
    title: 'First section',
    content: <div>First content</div>
  },
  {
    id: 'two',
    title: 'Second section',
    content: <div>Second content</div>
  },
  {
    id: 'disabled',
    title: 'Disabled section',
    disabled: true,
    content: <div>Disabled content</div>
  }
];

function getPanel(button) {
  return document.getElementById(button.getAttribute('aria-controls'));
}

describe('accordion', () => {
  test('opens the default item and toggles sections', () => {
    render(<Accordion items={items} defaultOpen="one" />);
    const first = screen.getByRole('button', { name: 'First section' });
    const second = screen.getByRole('button', { name: 'Second section' });

    expect(first.getAttribute('aria-expanded')).toBe('true');
    expect(getPanel(first).hidden).toBe(false);
    expect(second.getAttribute('aria-expanded')).toBe('false');
    expect(getPanel(second).hidden).toBe(true);

    fireEvent.click(second);
    expect(first.getAttribute('aria-expanded')).toBe('false');
    expect(getPanel(first).hidden).toBe(true);
    expect(second.getAttribute('aria-expanded')).toBe('true');
    expect(getPanel(second).hidden).toBe(false);
  });

  test('allows multiple open sections', () => {
    render(
      <Accordion items={items} defaultOpen={['one', 'two']} allowMultiple />
    );
    const first = screen.getByRole('button', { name: 'First section' });
    const second = screen.getByRole('button', { name: 'Second section' });

    expect(first.getAttribute('aria-expanded')).toBe('true');
    expect(second.getAttribute('aria-expanded')).toBe('true');

    fireEvent.click(first);
    expect(first.getAttribute('aria-expanded')).toBe('false');
    expect(second.getAttribute('aria-expanded')).toBe('true');
  });

  test('does not open a disabled section', () => {
    render(<Accordion items={items} />);
    const disabled = screen.getByRole('button', {
      name: 'Disabled section'
    });

    expect(disabled.disabled).toBe(true);
    fireEvent.click(disabled);
    expect(disabled.getAttribute('aria-expanded')).toBe('false');
  });

  test('opens the item referenced by the hash when enabled', () => {
    window.history.replaceState(null, '', '/#accordion-demo-two');
    render(<Accordion id="accordion-demo" items={items} syncHash />);

    expect(
      screen
        .getByRole('button', { name: 'Second section' })
        .getAttribute('aria-expanded')
    ).toBe('true');
    window.history.replaceState(null, '', '/');
  });
});
