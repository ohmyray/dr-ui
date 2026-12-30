import { render } from '@testing-library/react';
import { testCases, noRenderCases } from './map-wrapper-test-cases.js';

describe('map-wrapper', () => {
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

  describe(noRenderCases.ie.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = noRenderCases.ie;
      wrapper = render(testCase.element);
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });

  describe(noRenderCases.webgl.description, () => {
    let testCase;
    let wrapper;
    let tree;

    beforeEach(() => {
      testCase = noRenderCases.webgl;
      wrapper = render(testCase.element);
      tree = wrapper.container;
    });

    test('renders as expected', () => {
      expect(tree).toMatchSnapshot();
    });
  });
});
