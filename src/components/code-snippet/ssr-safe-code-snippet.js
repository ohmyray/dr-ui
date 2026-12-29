import React from 'react';
import PropTypes from 'prop-types';
import CodeSnippet from '@israyyo/mr-ui/code-snippet';

/**
 * Wraps mr-ui's CodeSnippet so copy buttons are enabled only after hydration.
 *
 * mr-ui decides whether to render copy buttons with
 * `CopyButton.isCopySupported()`, which is false during SSR and true in the
 * browser. Passing `onCopy` only after mount keeps the initial client render
 * identical to the server HTML and avoids React hydration mismatches.
 */
export default class SsrSafeCodeSnippet extends React.PureComponent {
  state = {
    mounted: false
  };

  componentDidMount() {
    this.setState({ mounted: true });
  }

  render() {
    const { onCopy, ...props } = this.props;
    return (
      <CodeSnippet
        {...props}
        onCopy={this.state.mounted ? onCopy : undefined}
      />
    );
  }
}

SsrSafeCodeSnippet.propTypes = {
  onCopy: PropTypes.func
};