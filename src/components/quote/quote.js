import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';

/**
 * A highlighted quotation with optional attribution and source.
 *
 * Use Quote to set apart a passage from a person, article, or specification.
 * Pass inline or block content as children and identify the source with
 * `attribution` and `source`.
 */
export default function Quote({ children, attribution, source, className }) {
  return (
    <blockquote
      className={classnames('dr-ui--quote mb18', className)}
      style={{
        margin: 0,
        padding: '2px 0 2px 18px',
        borderLeft: '4px solid #4264fb'
      }}
    >
      <div className="prose dr-ui--quote-content">{children}</div>
      {(attribution || source) && (
        <footer className="dr-ui--quote-footer txt-s color-gray mt6">
          {attribution && (
            <span className="dr-ui--quote-attribution">— {attribution}</span>
          )}
          {source && (
            <cite
              className="dr-ui--quote-source color-gray-light"
              style={{
                fontStyle: 'normal',
                marginLeft: attribution ? 6 : 0
              }}
            >
              {source}
            </cite>
          )}
        </footer>
      )}
    </blockquote>
  );
}

Quote.propTypes = {
  /** The quoted content. */
  children: PropTypes.node.isRequired,
  /** The person or group being quoted. */
  attribution: PropTypes.node,
  /** The publication, document, or other source of the quote. */
  source: PropTypes.node,
  /** Additional class names for the blockquote. */
  className: PropTypes.string
};
