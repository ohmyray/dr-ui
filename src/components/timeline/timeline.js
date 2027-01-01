import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';

const toneColors = {
  default: '#4264fb',
  success: '#388a34',
  warning: '#d97706',
  critical: '#d92d20'
};

/**
 * A vertical timeline of dated events or milestones.
 *
 * Use Timeline for release notes, project history, or any sequence where dates
 * and progress markers help readers scan the order of events.
 */
export default function Timeline({ items, className }) {
  if (!items || items.length === 0) return null;

  return (
    <ol
      className={classnames('dr-ui--timeline', className)}
      style={{ listStyle: 'none', margin: 0, padding: 0 }}
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const color = toneColors[item.tone] || toneColors.default;
        return (
          <li
            key={item.id || index}
            className="dr-ui--timeline-item"
            style={{
              position: 'relative',
              paddingLeft: 28,
              paddingBottom: isLast ? 0 : 20
            }}
          >
            {!isLast && (
              <span
                className="dr-ui--timeline-line"
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: 5,
                  top: 14,
                  bottom: -4,
                  width: 2,
                  background: '#d9dce4'
                }}
              />
            )}
            <span
              className={`dr-ui--timeline-marker dr-ui--timeline-marker--${item.tone || 'default'}`}
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: 0,
                top: 4,
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: color,
                boxShadow: '0 0 0 3px #ffffff'
              }}
            />
            {item.date && (
              <div className="dr-ui--timeline-date txt-s color-gray mb3">
                {item.date}
              </div>
            )}
            {item.title && (
              <div className="dr-ui--timeline-title txt-bold mb3">
                {item.title}
              </div>
            )}
            {item.description && (
              <div className="dr-ui--timeline-description prose mb3">
                {item.description}
              </div>
            )}
            {item.content}
          </li>
        );
      })}
    </ol>
  );
}

Timeline.propTypes = {
  /**
   * Each item is an object with the following properties:
   * - `id`: An optional unique string ID.
   * - `date`: A date or timestamp label.
   * - `title`: The event title.
   * - `description`: Supporting text for the event.
   * - `content`: Optional custom content such as a link or list.
   * - `tone`: The marker color, one of `default`, `success`, `warning`, or `critical`.
   */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      date: PropTypes.node,
      title: PropTypes.node,
      description: PropTypes.node,
      content: PropTypes.node,
      tone: PropTypes.oneOf(['default', 'success', 'warning', 'critical'])
    })
  ).isRequired,
  /** Additional class names for the timeline list. */
  className: PropTypes.string
};
