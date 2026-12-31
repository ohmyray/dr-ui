import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import MrTabs from '@israyyo/mr-ui/tabs';

function getFirstEnabledId(items) {
  const firstEnabled = items.find((item) => !item.disabled);
  return firstEnabled ? firstEnabled.id : undefined;
}

function parseHashId(hash, id) {
  const prefix = `#${id}-`;
  if (!hash || hash.indexOf(prefix) !== 0) return undefined;
  return hash.slice(prefix.length);
}

/**
 * Content tabs for documentation pages.
 *
 * Use Tabs to organize related content, such as installation options, language
 * examples, or platform-specific instructions. Each tab can contain any React
 * node, including code snippets and Notes.
 */
export default function Tabs({
  id,
  items,
  active,
  defaultActive,
  onChange,
  size = 'medium',
  tabBorder = true,
  themeTabsContainer = 'border-b border--darken10 mb18',
  themeTabList,
  themeTabItem = 'color-gray color-gray-dark-on-active color-blue-on-hover',
  syncHash = false
}) {
  const isControlled = active !== undefined;
  const [internalActive, setInternalActive] = useState(
    defaultActive || getFirstEnabledId(items)
  );
  const currentActive = isControlled ? active : internalActive;

  const itemsRef = useRef(items);
  const activeRef = useRef(currentActive);
  const onChangeRef = useRef(onChange);
  itemsRef.current = items;
  activeRef.current = currentActive;
  onChangeRef.current = onChange;

  function selectItem(value) {
    if (!value) return;
    if (!isControlled) setInternalActive(value);
    if (onChange) onChange(value);
    if (
      syncHash &&
      id &&
      typeof window !== 'undefined' &&
      window.history &&
      window.history.replaceState
    ) {
      const hash = `#${id}-${value}`;
      if (window.location.hash !== hash) {
        window.history.replaceState(
          null,
          '',
          `${window.location.pathname}${window.location.search}${hash}`
        );
      }
    }
  }

  useEffect(() => {
    if (!syncHash || !id || typeof window === 'undefined') return;
    const applyHash = () => {
      const hashId = parseHashId(window.location.hash, id);
      if (!hashId || hashId === activeRef.current) return;
      const match = itemsRef.current.find(
        (item) => item.id === hashId && !item.disabled
      );
      if (!match) return;
      if (!isControlled) setInternalActive(match.id);
      if (onChangeRef.current) onChangeRef.current(match.id);
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [id, isControlled, syncHash]);

  if (!items || items.length === 0) return null;

  const mrItems = items.map((item) => ({
    ...item,
    content: <div className="pt12">{item.content}</div>
  }));

  return (
    <div className="dr-ui--tabs mb18">
      <MrTabs
        id={id}
        items={mrItems}
        active={currentActive}
        onChange={selectItem}
        size={size}
        tabBorder={tabBorder}
        themeTabsContainer={themeTabsContainer}
        themeTabList={themeTabList}
        themeTabItem={themeTabItem}
      />
    </div>
  );
}

Tabs.propTypes = {
  /** Optional ID for the tab group. Also used as the hash prefix when `syncHash` is enabled. */
  id: PropTypes.string,
  /**
   * Each tab is an object with the following properties:
   * - `id` (required): A unique string ID.
   * - `label` (required): The tab label.
   * - `content` (required): The tab panel content.
   * - `disabled`: Whether the tab is disabled.
   */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.node.isRequired,
      content: PropTypes.node.isRequired,
      disabled: PropTypes.bool
    })
  ).isRequired,
  /** The ID of the active tab when used as a controlled component. */
  active: PropTypes.string,
  /** The ID of the initially active tab when uncontrolled. Defaults to the first enabled tab. */
  defaultActive: PropTypes.string,
  /** Called with the ID of the selected tab. */
  onChange: PropTypes.func,
  /** The tab size. */
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  /** Whether to show a bottom border on the active tab. */
  tabBorder: PropTypes.bool,
  /** Additional class names for the tab bar container. */
  themeTabsContainer: PropTypes.string,
  /** Additional class names for the tab list. */
  themeTabList: PropTypes.string,
  /** Additional class names for each tab item. */
  themeTabItem: PropTypes.string,
  /** Sync the selected tab with a URL hash like `#my-tabs-map`. Requires `id`. */
  syncHash: PropTypes.bool
};
