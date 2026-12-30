import React from 'react';
import { render } from '@testing-library/react';
import { testCases } from './product-menu-test-cases.js';

describe('product-menu', () => {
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

  describe(testCases.locationMenu.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.locationMenu;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.arbitraryElement.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.arbitraryElement;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.customStyle.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.customStyle;
      wrapper = render(testCase.element);
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.beta.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.beta;
      wrapper = render(testCase.element);
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });
  describe(testCases.betaLong.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.betaLong;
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
