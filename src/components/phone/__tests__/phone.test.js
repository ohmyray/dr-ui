import React from 'react';
import { render } from '@testing-library/react';
import { testCases } from './phone-test-cases.js';

describe('phone', () => {
  describe(testCases.iosHori.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      window.matchMedia = jest.fn().mockImplementation((query) => {
        return {
          matches: false,
          media: query,
          onchange: null,
          addListener: jest.fn(),
          removeListener: jest.fn()
        };
      });

      testCase = testCases.iosHori;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.iosVert.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.iosVert;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });
  describe(testCases.androidLandscape.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.androidLandscape;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });
  describe(testCases.androidVert.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.androidVert;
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
