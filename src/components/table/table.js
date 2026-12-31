import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';

function getRowKey(row, rowKey, index) {
  if (typeof rowKey === 'function') return rowKey(row, index);
  if (typeof rowKey === 'string' && row[rowKey] !== undefined) {
    return row[rowKey];
  }
  return index;
}

/**
 * A responsive data table with accessible headers and optional sticky header.
 *
 * Use Table for API parameters, compatibility matrices, and other structured
 * reference content that is not authored as Markdown.
 */
export default function Table({
  columns,
  rows,
  caption,
  stickyHeader = false,
  emptyMessage = 'No data',
  rowKey,
  className
}) {
  const headerStyle = stickyHeader
    ? {
        position: 'sticky',
        top: 0,
        zIndex: 1,
        background: '#ffffff'
      }
    : undefined;

  return (
    <div
      className={classnames('dr-ui--table-wrapper mb18', className)}
      style={{ overflowX: 'auto' }}
    >
      <table
        className="dr-ui--table w-full txt-s"
        style={{ borderCollapse: 'collapse' }}
      >
        {caption && (
          <caption className="txt-s color-gray txt-left pb6">{caption}</caption>
        )}
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="txt-bold py6 px12 border-b border--darken10"
                style={{
                  textAlign: column.align || 'left',
                  whiteSpace: 'nowrap',
                  ...headerStyle
                }}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows && rows.length > 0 ? (
            rows.map((row, rowIndex) => (
              <tr key={getRowKey(row, rowKey, rowIndex)}>
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="py6 px12 border-b border--darken10"
                    style={{
                      textAlign: column.align || 'left',
                      verticalAlign: 'top'
                    }}
                  >
                    {column.render
                      ? column.render(row, rowIndex)
                      : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="py12 px12 color-gray">
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

Table.propTypes = {
  /**
   * Column definitions. Each column supports:
   * - `key` (required): The key used to read the row value.
   * - `header` (required): The column heading.
   * - `align`: Text alignment, one of `left`, `center`, or `right`.
   * - `render`: Optional function receiving `(row, rowIndex)` for custom cells.
   */
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      header: PropTypes.node.isRequired,
      align: PropTypes.oneOf(['left', 'center', 'right']),
      render: PropTypes.func
    })
  ).isRequired,
  /** Row objects keyed by column `key` values. */
  rows: PropTypes.arrayOf(PropTypes.object).isRequired,
  /** An optional table caption. */
  caption: PropTypes.node,
  /** Keep the table header visible while scrolling. */
  stickyHeader: PropTypes.bool,
  /** Content displayed when there are no rows. */
  emptyMessage: PropTypes.node,
  /** Row key: a property name on each row, or a function receiving `(row, index)`. */
  rowKey: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
  /** Additional class names for the scroll wrapper. */
  className: PropTypes.string
};
