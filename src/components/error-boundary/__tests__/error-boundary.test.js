import React from 'react';
import { render, waitFor } from '@testing-library/react';
import { testCases } from './error-boundary-test-cases.js';

describe('error-boundary', () => {
  let consoleError;

  beforeEach(() => {
    // React logs errors caught by error boundaries to console.error.
    consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleError.mockRestore();
  });

  describe(testCases.basic.description, () => {
    const testCase = testCases.basic;

    test('renders as expected', () => {
      const { container } = render(testCase.element);
      expect(container).toMatchSnapshot();
    });

    test('no error', () => {
      const { container, queryByText } = render(testCase.element);
      expect(container.textContent).toContain(
        'This content does not trigger an error.'
      );
      expect(queryByText('Something went wrong')).toBeNull();
    });
  });

  describe(testCases.oops.description, () => {
    const testCase = testCases.oops;

    test('renders as expected', () => {
      const { container } = render(
        React.createElement(testCase.component, testCase.props)
      );
      return waitFor(() => {
        expect(container.textContent).toContain('Something went wrong');
      }).then(() => {
        expect(container).toMatchSnapshot();
      });
    });

    test('error is caught', () => {
      const { container } = render(
        React.createElement(testCase.component, testCase.props)
      );
      return waitFor(() => {
        expect(container.textContent).toContain('Something went wrong');
      }).then(() => {
        expect(container.textContent).toContain(
          'We sent the error to the team. Please refresh the page to try again.'
        );
        expect(container.textContent).toContain('Oops');
      });
    });
  });

  describe(testCases.oopsCustom.description, () => {
    const testCase = testCases.oopsCustom;

    test('renders as expected', () => {
      const { container } = render(
        React.createElement(testCase.component, testCase.props)
      );
      return waitFor(() => {
        expect(container.textContent).toContain('Well this is embarassing');
      }).then(() => {
        expect(container).toMatchSnapshot();
      });
    });

    test('error is caught', () => {
      const { container } = render(
        React.createElement(testCase.component, testCase.props)
      );
      return waitFor(() => {
        expect(container.textContent).toContain('Well this is embarassing');
      }).then(() => {
        expect(container.textContent).toContain(
          'This feature is having trouble loading, please try again later.'
        );
        expect(container.textContent).toContain('Oops');
      });
    });
  });
});
