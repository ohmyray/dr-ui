import React from 'react';
import { render } from '@testing-library/react';
import { testCases, noRenderCases } from './demo-iframe-test-cases.js';

describe('demo-iframe', () => {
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
  });

  describe(noRenderCases.token.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = noRenderCases.token;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.missing.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.missing;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree.children.length).toBe(0);
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.nogl.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.nogl;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree.querySelector('iframe')).not.toBeNull();
      expect(tree).toMatchSnapshot();
    });
  });
});
