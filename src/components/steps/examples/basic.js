/*
Basic steps.

Use `Steps` to present a multi-step procedure with consistent numbered markers.
*/
import React from 'react';
import Steps from '../steps';

const steps = [
  {
    id: 'install',
    title: 'Install the package',
    description: 'Add the package to your project.',
    content: (
      <pre>
        <code>npm install @israyyo/dr-ui</code>
      </pre>
    )
  },
  {
    id: 'import',
    title: 'Import a component',
    description: 'Import only the components you need.',
    content: (
      <pre>
        <code>import Card from &apos;@israyyo/dr-ui/card&apos;;</code>
      </pre>
    )
  },
  {
    id: 'customize',
    title: 'Add your content',
    description: 'Pass your titles, descriptions, and links to the component.'
  }
];

export default function Basic() {
  return <Steps steps={steps} />;
}
