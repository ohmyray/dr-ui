import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import Icon from '@israyyo/mr-ui/icon';
import themes from '../themes';

class Note extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isDismissed: false
    };
  }

  handleDismiss = () => {
    this.setState({ isDismissed: true });
    if (this.props.onDismiss) this.props.onDismiss();
  };

  render() {
    const { theme, title, children, action, dismissible } = this.props;
    const { isDismissed } = this.state;
    if (isDismissed) return null;
    const { label, image, background, color } = themes[theme];
    return (
      <div
        className={classnames(
          `dr-ui--note py18 px18 round flex mb18 ${background} ${color}`,
          { relative: dismissible }
        )}
        style={dismissible ? { paddingRight: 48 } : undefined}
      >
        <div className="mr18 none block-mm pt3">{image}</div>
        <div className="w-full prose wmin0">
          <div className="txt-bold mb6">{title || label}</div>
          {children}
          {action && <div className="mt12">{action}</div>}
        </div>
        {dismissible && (
          <button
            type="button"
            onClick={this.handleDismiss}
            aria-label="Dismiss"
            className="btn btn--transparent unround-t unround-br color-gray py6 px6 absolute top right"
          >
            <Icon name="close" />
          </button>
        )}
      </div>
    );
  }
}

Note.defaultProps = {
  theme: 'default'
};

Note.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  /** Optional action, such as a link or button, displayed below the note content. */
  action: PropTypes.node,
  /** Whether to show a close button that dismisses the note. */
  dismissible: PropTypes.bool,
  /** Called after the note is dismissed. */
  onDismiss: PropTypes.func,
  theme: PropTypes.oneOf([
    'warning',
    'error',
    'download',
    'legacy',
    'beta',
    'default',
    'new',
    'pricing'
  ])
};

export default Note;
