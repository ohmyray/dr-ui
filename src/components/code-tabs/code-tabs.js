import React, { useState } from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import Tabs from '../tabs';

/**
 * Tabbed code examples with optional filenames and copy buttons.
 *
 * Use CodeTabs to show the same example in multiple languages or formats.
 * Each tab renders a formatted code block and a copy button for the active
 * example.
 */
export default function CodeTabs({
  id,
  items,
  active,
  defaultActive,
  onChange,
  syncHash = false,
  className
}) {
  const [copiedId, setCopiedId] = useState(null);

  if (!items || items.length === 0) return null;

  function copyCode(tabId, code) {
    if (
      typeof navigator === 'undefined' ||
      !navigator.clipboard ||
      typeof navigator.clipboard.writeText !== 'function'
    ) {
      return;
    }
    const result = navigator.clipboard.writeText(code);
    if (result && typeof result.then === 'function') {
      result.then(() => setCopiedId(tabId)).catch(() => {});
    } else {
      setCopiedId(tabId);
    }
  }

  function handleCopy(event) {
    const tabId = event.currentTarget.getAttribute('data-tab-id');
    const item = items.find((candidate, index) => {
      return (candidate.id || `code-${index + 1}`) === tabId;
    });
    if (item) copyCode(tabId, item.code);
  }

  const tabs = items.map((item, index) => {
    const tabId = item.id || `code-${index + 1}`;
    const isCopied = copiedId === tabId;
    return {
      id: tabId,
      label: item.label,
      disabled: item.disabled,
      content: (
        <div className="dr-ui--code-tabs-panel relative">
          {item.filename && (
            <div className="dr-ui--code-tabs-header flex flex--center-cross justify--space-between bg-gray-faint border border--darken10 border-b-0 px12 py6 round-t">
              <span className="dr-ui--code-tabs-filename txt-s color-gray">
                {item.filename}
              </span>
              <button
                type="button"
                className="dr-ui--code-tabs-copy btn btn--transparent btn--s txt-s color-gray py3 px6"
                onClick={handleCopy}
                data-tab-id={tabId}
                aria-label={
                  isCopied
                    ? 'Copied'
                    : `Copy code${item.filename ? ` from ${item.filename}` : ''}`
                }
              >
                {isCopied ? 'Copied' : 'Copy'}
              </button>
            </div>
          )}
          <div className="dr-ui--code-tabs-pre-wrapper relative">
            {!item.filename && (
              <button
                type="button"
                className="dr-ui--code-tabs-copy btn btn--white btn--s txt-s color-gray py3 px6 absolute top right"
                onClick={handleCopy}
                data-tab-id={tabId}
                aria-label={
                  isCopied
                    ? 'Copied'
                    : `Copy code${item.filename ? ` from ${item.filename}` : ''}`
                }
                style={{ top: 8, right: 8 }}
              >
                {isCopied ? 'Copied' : 'Copy'}
              </button>
            )}
            <pre
              className={classnames(
                'dr-ui--code-tabs-pre bg-gray-faint border border--darken10 round px12 py12 overflow-auto txt-s',
                {
                  'border-t-0': item.filename,
                  pr36: !item.filename
                }
              )}
              style={{ margin: 0 }}
            >
              <code
                className={
                  item.language ? `language-${item.language}` : undefined
                }
              >
                {item.code}
              </code>
            </pre>
          </div>
        </div>
      )
    };
  });

  return (
    <div className={classnames('dr-ui--code-tabs mb18', className)}>
      <Tabs
        id={id}
        items={tabs}
        active={active}
        defaultActive={defaultActive}
        onChange={onChange}
        syncHash={syncHash}
      />
    </div>
  );
}

CodeTabs.propTypes = {
  /** Optional ID for the tab group. Also used as the hash prefix when `syncHash` is enabled. */
  id: PropTypes.string,
  /**
   * Each tab is an object with the following properties:
   * - `id`: An optional unique string ID.
   * - `label` (required): The tab label, such as the language name.
   * - `code` (required): The code string displayed in the panel.
   * - `language`: An optional language name added as a `language-*` class.
   * - `filename`: An optional filename displayed above the code.
   * - `disabled`: Whether the tab is disabled.
   */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      label: PropTypes.node.isRequired,
      code: PropTypes.string.isRequired,
      language: PropTypes.string,
      filename: PropTypes.string,
      disabled: PropTypes.bool
    })
  ).isRequired,
  /** The ID of the active tab when used as a controlled component. */
  active: PropTypes.string,
  /** The ID of the initially active tab when uncontrolled. */
  defaultActive: PropTypes.string,
  /** Called with the ID of the selected tab. */
  onChange: PropTypes.func,
  /** Sync the selected tab with a URL hash. Requires `id`. */
  syncHash: PropTypes.bool,
  /** Additional class names for the wrapper. */
  className: PropTypes.string
};
