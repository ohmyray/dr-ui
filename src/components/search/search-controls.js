/* eslint-disable jsx-a11y/no-autofocus */

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import Icon from '@israyyo/mr-ui/icon';

export class SearchButton extends React.PureComponent {
  render() {
    const { background, narrow, isFacade, onClick, placeholder } = this.props;
    const Element = isFacade ? 'div' : 'button';
    const buttonProps = {
      ...(!isFacade && { onClick })
    };
    return (
      <Element
        className={classnames(
          'flex flex--center-cross bg-white border--gray-lighter border border--gray-on-hover border--blue-on-active py6 pl6 pr12 round txt-s',
          {
            'btn--white': background !== 'light',
            wmax30: narrow,
            'w-full': !narrow
          }
        )}
        {...buttonProps}
        style={narrow ? { paddingLeft: '12px', paddingRight: '12px' } : {}}
      >
        <span
          className={classnames('', {
            mr6: !narrow,
            'color-gray': background === 'light'
          })}
        >
          <svg className="icon w18 h18 block">
            {narrow && <title>Search</title>}
            <use xlinkHref="#icon-search" />
          </svg>
        </span>{' '}
        {!narrow && (
          <span
            className={classnames('', {
              'color-gray': background === 'light'
            })}
          >
            {placeholder || 'Search'}
          </span>
        )}
      </Element>
    );
  }
}

SearchButton.defaultProps = {
  background: 'light',
  isFacade: true
};

SearchButton.propTypes = {
  background: PropTypes.oneOf(['light', 'dark']),
  narrow: PropTypes.bool,
  isFacade: PropTypes.bool,
  onClick: PropTypes.func,
  placeholder: PropTypes.string
};

export const SearchInput = (props) => {
  const {
    placeholder,
    getLabelProps,
    useModal,
    getInputProps,
    autoFocus,
    isLoading
  } = props;

  const [isFocused, setIsFocused] = useState(autoFocus);

  function handleInputFocus() {
    setIsFocused(true);
  }

  function handleInputBlur() {
    setIsFocused(false);
  }

  const labelProps = {
    ...(getLabelProps && getLabelProps())
  };
  const inputProps = {
    ...(getInputProps && getInputProps)
  };

  const { value, onChange } = inputProps;

  function handleCloseButtonClick() {
    // clear the input
    onChange({
      target: {
        value: ''
      }
    });
  }

  return (
    <>
      <label className="cursor-pointer" {...labelProps} htmlFor="searchInput">
        <div
          className={classnames(
            'absolute flex flex--center-cross flex--center-main',
            {
              'w60 h60': useModal
            }
          )}
          style={{
            height: !useModal && 48,
            width: !useModal && 48
          }}
        >
          <svg className={classnames('icon color-darken50 w24 h24')}>
            <title>Search</title>
            <use xlinkHref="#icon-search" />
          </svg>
        </div>
      </label>
      <input
        id="searchInput"
        autoFocus={autoFocus}
        placeholder={placeholder}
        className={classnames('input bg-white txt-color round-bold', {
          'px60 h60': useModal,
          'border border--gray-lighter border--gray-on-hover border--blue-on-active':
            !useModal,
          'is-active': isFocused
        })}
        {...inputProps}
        style={{
          height: !useModal && 48,
          paddingLeft: !useModal && 48,
          paddingRight: !useModal && 48,
          boxShadow: 'none'
        }}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
      />
      {!isLoading && value && value.length && (
        <div
          className={classnames('absolute top right', {
            mt12: !useModal,
            mt18: useModal
          })}
        >
          <button
            type="button"
            className="link px12 link--gray"
            onClick={handleCloseButtonClick}
          >
            <Icon name="close" size={24} />
          </button>
        </div>
      )}
      {isLoading && (
        <div
          className={classnames('absolute top right', {
            mt12: !useModal,
            mt18: useModal
          })}
        >
          <div className="px12 h24 flex flex--center-cross">
            <div className="loading loading--s"></div>
          </div>
        </div>
      )}
    </>
  );
};

SearchInput.propTypes = {
  autoFocus: false
};

SearchInput.propTypes = {
  getLabelProps: PropTypes.func,
  getInputProps: PropTypes.object,
  useModal: PropTypes.bool.isRequired,
  placeholder: PropTypes.string.isRequired,
  autoFocus: PropTypes.bool,
  isLoading: PropTypes.bool
};
