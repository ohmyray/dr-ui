import { render } from '@testing-library/react';
import { testCases } from './tag-test-cases.js';

describe('tag', () => {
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

  describe(testCases.custom.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.custom;
      wrapper = render(testCase.element);
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });
  describe(testCases.small.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = testCases.small;
      wrapper = render(testCase.element);
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });
});
