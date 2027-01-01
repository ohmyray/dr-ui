import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';

/**
 * Inline keyboard key caps for shortcuts.
 *
 * Use Kbd to render key combinations such as `Shift + ?` in documentation and
 * help text. Keys are separated by a configurable character and each key uses
 * a semantic `kbd` element.
 */
export default function Kbd({ keys, separator = '+', className }) {
  if (!keys || keys.length === 0) return null;

  return (
    <span className={classnames('dr-ui--kbd inline-block', className)}>
      {keys.map((key, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <span
              className="dr-ui--kbd-separator color-gray mx3"
              aria-hidden="true"
            >
              {separator}
            </span>
          )}
          <kbd
            className="dr-ui--kbd-key"
            style={{
              display: 'inline-block',
              padding: '1px 6px',
              minWidth: 22,
              textAlign: 'center',
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
              fontSize: '0.85em',
              lineHeight: 1.5,
              color: '#24292f',
              background: '#f6f8fa',
              border: '1px solid #d0d7de',
              borderBottomWidth: 2,
              borderRadius: 4,
              boxShadow: 'inset 0 -1px 0 rgba(27, 31, 36, 0.06)'
            }}
          >
            {key}
          </kbd>
        </React.Fragment>
      ))}
    </span>
  );
}

Kbd.propTypes = {
  /** An ordered list of keys in the shortcut, for example `['Shift', '?']`. */
  keys: PropTypes.arrayOf(PropTypes.node).isRequired,
  /** The separator rendered between keys. */
  separator: PropTypes.node,
  /** Additional class names for the wrapper. */
  className: PropTypes.string
};
