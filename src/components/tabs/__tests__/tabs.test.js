import React, { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Tabs from '../tabs';

const items = [
  { id: 'one', label: 'One', content: <div>Panel one</div> },
  { id: 'two', label: 'Two', content: <div>Panel two</div> },
  {
    id: 'three',
    label: 'Three',
    disabled: true,
    content: <div>Panel three</div>
  }
];

function ControlledTabs() {
  const [active, setActive] = useState('one');
  return (
    <div>
      <span data-testid="active-tab">{active}</span>
      <Tabs items={items} active={active} onChange={setActive} />
    </div>
  );
}

describe('tabs', () => {
  test('renders the first enabled tab and switches on click', () => {
    render(<Tabs items={items} />);

    expect(
      screen.getByRole('tab', { name: 'One' }).getAttribute('aria-selected')
    ).toBe('true');
    expect(screen.getByText('Panel one')).toBeTruthy();

    fireEvent.focus(screen.getByRole('tab', { name: 'Two' }));
    fireEvent.mouseDown(screen.getByRole('tab', { name: 'Two' }), {
      button: 0
    });

    expect(
      screen.getByRole('tab', { name: 'Two' }).getAttribute('aria-selected')
    ).toBe('true');
    expect(screen.getByText('Panel two')).toBeTruthy();
  });

  test('does not select a disabled tab', () => {
    render(<Tabs items={items} />);
    const disabled = screen.getByRole('tab', { name: 'Three' });

    expect(disabled.disabled).toBe(true);
    fireEvent.focus(disabled);
    fireEvent.mouseDown(disabled, { button: 0 });
    expect(
      screen.getByRole('tab', { name: 'One' }).getAttribute('aria-selected')
    ).toBe('true');
  });

  test('supports controlled mode', () => {
    render(<ControlledTabs />);

    fireEvent.focus(screen.getByRole('tab', { name: 'Two' }));
    fireEvent.mouseDown(screen.getByRole('tab', { name: 'Two' }), {
      button: 0
    });

    expect(screen.getByTestId('active-tab').textContent).toBe('two');
    expect(screen.getByText('Panel two')).toBeTruthy();
  });

  test('syncs the active tab with the hash when enabled', () => {
    window.history.replaceState(null, '', '/#tabs-demo-two');
    render(<Tabs id="tabs-demo" items={items} syncHash />);

    expect(
      screen.getByRole('tab', { name: 'Two' }).getAttribute('aria-selected')
    ).toBe('true');
    expect(screen.getByText('Panel two')).toBeTruthy();
    window.history.replaceState(null, '', '/');
  });
});
