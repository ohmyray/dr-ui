import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';

/**
 * A description list for term and value pairs.
 *
 * Use DefinitionList for glossary entries, API metadata, or any structured
 * key-value content that should be rendered as semantic `dl`, `dt`, and `dd`
 * elements instead of a table.
 */
export default function DefinitionList({
  items,
  layout = 'stacked',
  className
}) {
  if (!items || items.length === 0) return null;
  const isInline = layout === 'inline';

  return (
    <dl
      className={classnames(
        'dr-ui--definition-list mb18',
        `dr-ui--definition-list--${layout}`,
        className
      )}
      style={
        isInline
          ? {
              display: 'grid',
              gridTemplateColumns: 'minmax(140px, 220px) minmax(0, 1fr)',
              columnGap: 18,
              rowGap: 12,
              margin: 0
            }
          : { margin: 0 }
      }
    >
      {items.map((item, index) => (
        <div
          key={item.id || index}
          className="dr-ui--definition-list-row"
          style={
            isInline
              ? { display: 'contents' }
              : { marginBottom: index === items.length - 1 ? 0 : 16 }
          }
        >
          <dt className={classnames('txt-bold', { mb3: !isInline })}>
            {item.term}
          </dt>
          <dd className="ml0" style={{ marginLeft: 0, minWidth: 0 }}>
            {item.description}
          </dd>
        </div>
      ))}
    </dl>
  );
}

DefinitionList.propTypes = {
  /**
   * Each item is an object with the following properties:
   * - `id`: An optional unique string ID.
   * - `term` (required): The term or label.
   * - `description` (required): The value or description for the term.
   */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      term: PropTypes.node.isRequired,
      description: PropTypes.node.isRequired
    })
  ).isRequired,
  /** Display terms and descriptions side by side (`inline`) or stacked vertically. */
  layout: PropTypes.oneOf(['stacked', 'inline']),
  /** Additional class names for the list container. */
  className: PropTypes.string
};
