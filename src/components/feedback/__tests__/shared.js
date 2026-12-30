import { fireEvent } from '@testing-library/react/pure';

function getLastParagraph(feedback) {
  const paragraphs = feedback.container.querySelectorAll('p');
  return paragraphs[paragraphs.length - 1];
}

export function expectThankYou(feedback) {
  // After submit, expect to see the thank you message
  const thankYou = getLastParagraph(feedback);
  expect(thankYou.textContent).toEqual(
    'Our documentation team will read your feedback. Thank you for helping us improve this page.'
  );
}

// Asserts that the textarea will show an error message when the character limit is met
// and the submit button becomes disabled
export function textTooLong(feedback) {
  const textarea = feedback.container.querySelector('textarea');
  // Add too much text
  fireEvent.change(textarea, {
    target: {
      value: `${"I found a sandwich and I want to know why there isn't any mayonnaise.".repeat(
        30
      )}`
    }
  });
  const feedbackLength = feedback.container.querySelector('#feedback-length');
  expect(feedbackLength.textContent).toEqual('-1070');
  const overLimit = feedback.container.querySelector('div[role="alert"] div');
  expect(overLimit.textContent).toEqual('Your feedback is over the limit.');
  // Submit button is disabled when user enters too long text
  expect(
    feedback.container.querySelector('#feedback-submit-button').disabled
  ).toBeTruthy();
}

// Asserts that the textarea will show an error message when the number of characters
// has not met the minimum
export function textTooShort(feedback) {
  const textarea = feedback.container.querySelector('textarea');
  const submitButton = feedback.container.querySelector(
    '#feedback-submit-button'
  );
  fireEvent.change(textarea, {
    target: {
      value: ' '
    }
  });
  fireEvent.click(submitButton);
  expect(feedback.container.querySelector('#feedback-length').textContent).toEqual(
    '999'
  );
  expect(
    feedback.container.querySelector('div[role="alert"] div').textContent
  ).toEqual('Tell us more!');
}

export function textJustRight(feedback) {
  const textarea = feedback.container.querySelector('textarea');
  fireEvent.change(textarea, {
    target: {
      value:
        "I found a sandwich and I want to know why there isn't any mayonnaise."
    }
  });
  // Button is enabled now that user submitted feedback
  expect(
    feedback.container.querySelector('#feedback-submit-button').disabled
  ).toBeFalsy();
  expect(feedback.container.querySelector('#feedback-length').textContent).toEqual(
    '931'
  );
}
