import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import Feedback from '../feedback';
import { textJustRight } from './shared';

test('Generate snapshot for feedback confirmation', () => {
  const feedback = render(
    <Feedback
      site="dr-ui"
      location={{
        pathname: '/mapbox-gl-js/api/',
        hash: '#lnglat'
      }}
      webhook={{
        production: '',
        staging: ''
      }}
    />
  );

  // click Yes
  const btn = feedback.container.querySelector('button#feedback-button-yes');
  fireEvent.click(btn);

  // choose 'Solved my problem'
  const radioInput = feedback.container.querySelector(
    'input[value="solved-my-problem"]'
  );
  fireEvent.click(radioInput);

  textJustRight(feedback);

  expect(feedback.asFragment()).toMatchSnapshot();
});
