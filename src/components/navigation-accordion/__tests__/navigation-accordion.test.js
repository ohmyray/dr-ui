import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { testCases } from './navigation-accordion-test-cases.js';

describe('navigation-accordion', () => {
  describe(testCases.basic.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.basic;
      wrapper = render(testCase.element);
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });

    test('toggle navigation', () => {
      // mount the test case
      const component = render(testCase.element);
      // assert that subpages are not visible
      expect(component.container.querySelector('#menu-guides')).toBeFalsy();
      // find the first button (chevron-down icon)
      const navLink = component.container.querySelector('button');
      // click the button
      fireEvent.click(navLink);
      // after click, assert that subpages are now visible
      expect(component.container.querySelector('#menu-guides')).toBeTruthy();
    });
  });

  describe(testCases.withTags.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.withTags;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.noParent.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      Object.defineProperty(document.body, 'clientWidth', {
        configurable: true,
        value: 1000
      });

      testCase = testCases.noParent;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });
});
