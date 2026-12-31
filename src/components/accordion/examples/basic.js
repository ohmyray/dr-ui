/*
Basic accordion.

Use `Accordion` for FAQs or optional details that should be collapsed by
default.
*/
import React from 'react';
import Accordion from '../accordion';

const items = [
  {
    id: 'what-is-it',
    title: 'What is Accordion?',
    content: (
      <p>
        Accordion is a content component for showing collapsible sections on a
        documentation page.
      </p>
    )
  },
  {
    id: 'navigation',
    title: 'How is it different from NavigationAccordion?',
    content: (
      <p>
        NavigationAccordion is used in the sidebar for navigation, while
        Accordion is used for page content.
      </p>
    )
  },
  {
    id: 'disabled',
    title: 'Disabled section',
    disabled: true,
    content: <p>This section cannot be opened.</p>
  }
];

export default function Basic() {
  return <Accordion items={items} defaultOpen="what-is-it" />;
}
