/*
Controlled tabs.

Use `active` and `onChange` to control the selected tab from a parent
component.
*/
import React, { useState } from 'react';
import Tabs from '../tabs';

const items = [
  { id: 'npm', label: 'npm', content: <p>Install with npm.</p> },
  { id: 'yarn', label: 'Yarn', content: <p>Install with Yarn.</p> }
];

export default function Controlled() {
  const [active, setActive] = useState('npm');
  return (
    <div>
      <p className="txt-s color-gray mb6">Selected package manager: {active}</p>
      <Tabs items={items} active={active} onChange={setActive} />
    </div>
  );
}
