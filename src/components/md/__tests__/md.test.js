import { render } from '@testing-library/react';
import { testCases } from './md-test-cases.js';

describe('Md', () => {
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
});
