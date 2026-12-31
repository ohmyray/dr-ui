import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import Icon from '@israyyo/mr-ui/icon';

function normalizeOpen(value, allowMultiple) {
  const ids = Array.isArray(value) ? value : value ? [value] : [];
  return allowMultiple ? ids : ids.slice(0, 1);
}

function sameItems(a, b) {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function getBaseId(id, items) {
  const rawId = id || items.map((item) => item.id).join('-');
  return `dr-ui-accordion-${rawId}`.replace(/[^a-zA-Z0-9_-]/g, '-');
}

/**
 * Collapsible content sections for documentation pages.
 *
 * Use Accordion for FAQs, API parameter details, or troubleshooting steps that
 * do not need to be visible all at once. Unlike NavigationAccordion, this
 * component is for page content rather than sidebar navigation.
 */
export default function Accordion({
  id,
  items,
  defaultOpen,
  openIds,
  allowMultiple = false,
  onChange,
  syncHash = false
}) {
  const isControlled = openIds !== undefined;
  const [internalOpen, setInternalOpen] = useState(() =>
    normalizeOpen(defaultOpen, allowMultiple).filter((openId) =>
      items.some((item) => item.id === openId && !item.disabled)
    )
  );
  const currentOpen = isControlled
    ? normalizeOpen(openIds, allowMultiple)
    : internalOpen;

  const itemsRef = useRef(items);
  const openRef = useRef(currentOpen);
  const onChangeRef = useRef(onChange);
  itemsRef.current = items;
  openRef.current = currentOpen;
  onChangeRef.current = onChange;

  const baseId = getBaseId(id, items);

  const updateOpen = (nextOpen) => {
    if (sameItems(nextOpen, openRef.current)) return;
    if (!isControlled) setInternalOpen(nextOpen);
    if (onChange) onChange(nextOpen);
  };

  const updateHash = (openId) => {
    if (
      !syncHash ||
      !id ||
      typeof window === 'undefined' ||
      !window.history ||
      !window.history.replaceState
    ) {
      return;
    }
    const prefix = `#${id}-`;
    if (openId) {
      const hash = `${prefix}${openId}`;
      if (window.location.hash !== hash) {
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}${hash}`
        );
      }
    } else if (window.location.hash.indexOf(prefix) === 0) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }
  };

  function toggleItem(item) {
    if (item.disabled) return;
    const isOpen = currentOpen.indexOf(item.id) > -1;
    let nextOpen;
    if (allowMultiple) {
      nextOpen = isOpen
        ? currentOpen.filter((openId) => openId !== item.id)
        : currentOpen.concat(item.id);
    } else {
      nextOpen = isOpen ? [] : [item.id];
    }
    updateOpen(nextOpen);
    if (isOpen) {
      updateHash(nextOpen.length ? nextOpen[nextOpen.length - 1] : undefined);
    } else {
      updateHash(item.id);
    }
  }

  function handleButtonClick(event) {
    const itemId = event.currentTarget.getAttribute('data-item-id');
    const item = items.filter((candidate) => candidate.id === itemId)[0];
    if (item) toggleItem(item);
  }

  useEffect(() => {
    if (!syncHash || !id || typeof window === 'undefined') return;
    const applyHash = () => {
      const prefix = `#${id}-`;
      if (!window.location.hash || window.location.hash.indexOf(prefix) !== 0) {
        return;
      }
      const hashId = window.location.hash.slice(prefix.length);
      const match = itemsRef.current.find(
        (item) => item.id === hashId && !item.disabled
      );
      if (!match) return;
      const nextOpen = allowMultiple
        ? openRef.current.indexOf(match.id) === -1
          ? openRef.current.concat(match.id)
          : openRef.current
        : [match.id];
      if (sameItems(nextOpen, openRef.current)) return;
      if (!isControlled) setInternalOpen(nextOpen);
      if (onChangeRef.current) onChangeRef.current(nextOpen);
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [allowMultiple, id, isControlled, syncHash]);

  if (!items || items.length === 0) return null;

  return (
    <div className="dr-ui--accordion border-t border--darken10 mb18">
      {items.map((item) => {
        const isOpen = currentOpen.indexOf(item.id) > -1;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div
            key={item.id}
            className="dr-ui--accordion-item border-b border--darken10"
          >
            <h3 className="txt-m" style={{ margin: 0 }}>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled}
                data-item-id={item.id}
                onClick={handleButtonClick}
                className={classnames(
                  'w-full flex flex--space-between-main flex--center-cross txt-bold txt-left py12 px0',
                  {
                    'cursor-pointer': !item.disabled,
                    'cursor-default color-gray-light': item.disabled
                  }
                )}
                style={{
                  background: 'transparent',
                  border: 0,
                  color: 'inherit',
                  font: 'inherit',
                  textAlign: 'left'
                }}
              >
                <span>{item.title}</span>
                <span
                  className="ml12 flex-child-no-shrink color-gray"
                  aria-hidden="true"
                >
                  <Icon
                    name={isOpen ? 'chevron-up' : 'chevron-down'}
                    inline={true}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb12 prose"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}

Accordion.propTypes = {
  /** Optional ID for the accordion. Also used as the hash prefix when `syncHash` is enabled. */
  id: PropTypes.string,
  /**
   * Each item is an object with the following properties:
   * - `id` (required): A unique string ID.
   * - `title` (required): The clickable section heading.
   * - `content` (required): The collapsible section content.
   * - `disabled`: Whether the section is disabled.
   */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.node.isRequired,
      content: PropTypes.node.isRequired,
      disabled: PropTypes.bool
    })
  ).isRequired,
  /** The ID or array of IDs to open initially. */
  defaultOpen: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string)
  ]),
  /** The open item IDs when used as a controlled component. */
  openIds: PropTypes.arrayOf(PropTypes.string),
  /** Allow more than one section to be open at a time. */
  allowMultiple: PropTypes.bool,
  /** Called with an array of open item IDs. */
  onChange: PropTypes.func,
  /** Sync the open item with a URL hash like `#my-accordion-section`. Requires `id`. */
  syncHash: PropTypes.bool
};
