import React from 'react';
import { render } from '@testing-library/react';
import AnalyticsShell from '../analytics-shell';
import { testCases } from './analytics-shell-test-cases.js';
import * as Sentry from '@sentry/browser';
import { Integrations as TracingIntegrations } from '@sentry/tracing';

jest.mock('@sentry/browser');

describe('AnalyticsShell', () => {
  beforeEach(() => {
    window.initializeMapboxAnalytics = jest.fn();
  });
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe(testCases.basic.description, () => {
    const testCase = testCases.basic;

    test('renders as expected', () => {
      const { container } = render(testCase.element);
      expect(container).toMatchSnapshot();
    });

    // initSentry loads Sentry with dynamic import(), so it resolves asynchronously.
    test('sentry init', (done) => {
      const { unmount } = render(testCase.element);
      setTimeout(() => {
        try {
          expect(Sentry.init).toHaveBeenCalledWith({
            dsn: 'https://6ba8cfeeedad4fb7acb8576f0fd6e266@sentry.io/1384508',
            environment: 'staging',
            integrations: [new TracingIntegrations.BrowserTracing()],
            tracesSampleRate: 0.05
          });
          unmount();
          done();
        } catch (error) {
          done(error);
        }
      }, 0);
    });

    test('mbxMetadata', () => {
      const { unmount } = render(testCase.element);
      expect(global.mbxMetadata).toEqual({
        product: 'Documentation',
        service: 'Platform'
      });
      unmount();
      expect(global.mbxMetadata).toBeUndefined();
    });

    test('web-analytics init', () => {
      render(testCase.element);
      expect(window.initializeMapboxAnalytics).toHaveBeenCalledWith({
        segmentIntegrations: {
          Drift: false
        }
      });
    });
  });

  test('No Sentry', () => {
    render(
      <AnalyticsShell disableSentry={true} location={{ pathname: '/dr-ui/' }}>
        Hello world!
      </AnalyticsShell>
    );
    expect(Sentry.init).not.toHaveBeenCalled();
  });

  test('Custom Sentry', (done) => {
    const { unmount } = render(
      <AnalyticsShell
        sentry={{ dsn: 'abcd!' }}
        sentryPerformance={{}} // disable performance
        location={{ pathname: '/dr-ui/' }}
      >
        Hello world!
      </AnalyticsShell>
    );
    setTimeout(() => {
      try {
        expect(Sentry.init).toHaveBeenCalledWith({
          dsn: 'abcd!',
          environment: 'staging'
        });
        unmount();
        done();
      } catch (error) {
        done(error);
      }
    }, 0);
  });

  test('No web-analytics', () => {
    render(
      <AnalyticsShell
        disableWebAnalytics={true}
        location={{ pathname: '/dr-ui/' }}
      >
        Hello world!
      </AnalyticsShell>
    );
    expect(window.initializeMapboxAnalytics).not.toHaveBeenCalled();
  });

  test('Custom webAnalytics', () => {
    render(
      <AnalyticsShell
        webAnalytics={{ marketoMunchkin: false }}
        location={{ pathname: '/dr-ui/' }}
      >
        Hello world!
      </AnalyticsShell>
    );
    expect(window.initializeMapboxAnalytics).toHaveBeenCalledWith({
      marketoMunchkin: false
    });
  });
});
