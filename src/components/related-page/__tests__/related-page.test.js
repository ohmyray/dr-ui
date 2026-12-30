import React from 'react';
import { render } from '@testing-library/react';
import { testCases } from './related-page-test-cases.js';

describe('related-page', () => {
  describe(testCases.tutorial.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.tutorial;
      wrapper = render(testCase.element);
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });
  describe(testCases.troubleshooting.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.troubleshooting;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });
  describe(testCases.guide.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.guide;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });
  describe(testCases.glossary.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.glossary;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });
  describe(testCases.example.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.example;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.children.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.children;
      wrapper = render(testCase.element);
      tree = wrapper.container;
    });
    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.playground.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.playground;
      wrapper = render(
        React.createElement(testCase.component, testCase.props)
      );
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.video.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.video;
      wrapper = render(testCase.element);
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(testCases.next.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.next;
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
