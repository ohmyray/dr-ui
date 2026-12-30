import React from 'react';
import { render } from '@testing-library/react';
import { testCases } from './highlight-test-cases.js';

describe('syntax-highlighting', () => {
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

  describe(testCases.objc.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.objc;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.java.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.java;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.css.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.css;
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
