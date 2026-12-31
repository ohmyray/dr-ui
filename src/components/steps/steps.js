import React from 'react';
import PropTypes from 'prop-types';

/**
 * A numbered sequence of instructions.
 *
 * Use Steps to present multi-step workflows with a consistent number marker,
 * title, description, and optional content such as code snippets or Notes.
 */
export default function Steps({ steps }) {
  if (!steps || steps.length === 0) return null;
  return (
    <ol
      className="dr-ui--steps"
      style={{ listStyle: 'none', margin: 0, padding: 0 }}
    >
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li
            key={step.id || index}
            className="dr-ui--step flex"
            style={{ marginBottom: isLast ? 0 : 18 }}
          >
            <div
              className="dr-ui--step-number flex flex--center-main flex--center-cross flex-child-no-shrink mr12 bg-blue color-white round-full txt-s txt-bold"
              aria-hidden="true"
              style={{ width: 28, height: 28 }}
            >
              {index + 1}
            </div>
            <div className="dr-ui--step-body w-full wmin0 prose">
              <div className="txt-bold mb6">{step.title}</div>
              {step.description && (
                <div className="mb6">{step.description}</div>
              )}
              {step.content}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

Steps.propTypes = {
  /**
   * Each step is an object with the following properties:
   * - `id`: An optional unique string ID.
   * - `title` (required): The step title.
   * - `description`: Supporting text shown below the title.
   * - `content`: Optional content such as code snippets or Notes.
   */
  steps: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      title: PropTypes.node.isRequired,
      description: PropTypes.node,
      content: PropTypes.node
    })
  ).isRequired
};
