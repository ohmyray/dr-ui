import { render } from '@testing-library/react';
import { testCases } from './plugins-test-cases.js';

// jsdom does not implement canvas.toDataURL, which AppropriateImage calls.
HTMLCanvasElement.prototype.toDataURL = () => 'data:image/png;base64,';

describe('Plugins', () => {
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
