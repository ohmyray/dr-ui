import React from 'react';
import { fireEvent, render } from '@testing-library/react/pure';
import Feedback from '../feedback';
import { expectThankYou, textJustRight } from './shared';

import * as Sentry from '@sentry/browser';

jest.mock('@sentry/browser');

const SentryMockScope = {
  setTag: jest.fn(),
  setLevel: jest.fn(),
  setFingerprint: jest.fn()
};
Sentry.withScope.mockImplementation((callback) => {
  callback(SentryMockScope);
});

describe('Does not send event to Sentry', () => {
  const feedback = render(
    <Feedback
      site="dr-ui"
      location={{
        pathname: '/mapbox-gl-js/api/',
        hash: '#lnglat'
      }}
      feedbackSentryDsn={false}
      webhook={{
        production: '',
        staging: ''
      }}
    />
  );
  // Click the Yes button
  const btn = feedback.container.querySelector('button#feedback-button-yes');
  fireEvent.click(btn);

  describe('Choose an option and submit feedback', () => {
    test('Check that submit button is enabled after an option is selected', () => {
      const radioInput = feedback.container.querySelector(
        'input[value="solved-my-problem"]'
      );
      fireEvent.click(radioInput);
    });

    test('Enter text feedback', () => textJustRight(feedback));

    test('After submit, expect to see the thank you message', () => {
      const submitButton = feedback.container.querySelector(
        '#feedback-submit-button'
      );
      fireEvent.click(submitButton);
      expectThankYou(feedback);
    });
    test('Sentry is not called', () => {
      expect(Sentry.init).not.toHaveBeenCalled();
      expect(Sentry.captureMessage).not.toHaveBeenCalled();
    });
  });
});
