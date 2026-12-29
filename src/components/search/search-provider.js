import React from 'react';
import PropTypes from 'prop-types';
import { SearchProvider, WithSearch } from '@elastic/react-search-ui';
import SiteSearchAPIConnector from '@elastic/search-ui-site-search-connector';
import { SearchBox } from './search-box';

// Created only after the search UI chunk is loaded, never in the initial page bundle.
const defaultConnector = new SiteSearchAPIConnector({
  engineKey: 'zpAwGSb8YMXtF9yDeS5K', // public engine key
  engineName: 'docs',
  documentType: ['page'],
  beforeSearchCall: (
    // if no results, retry with spelling suggestion
    existingSearchOptions,
    next
  ) =>
    next({
      ...existingSearchOptions,
      spelling: 'retry'
    })
});

class Search extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      firstRender: true // used to trigger the search modal only on the first click of SearchFacade
    };
  }

  componentDidUpdate() {
    if (this.state.firstRender) {
      this.setState({
        firstRender: false
      });
    }
  }

  render() {
    const { resultsOnly, useModal } = this.props;
    const { firstRender } = this.state;
    const connector = this.props.connector || defaultConnector;

    function handleMapContext({
      isLoading,
      searchTerm,
      setSearchTerm,
      results,
      trackClickThrough,
      wasSearched,
      reset
    }) {
      return {
        isLoading,
        searchTerm,
        setSearchTerm,
        results,
        trackClickThrough,
        wasSearched,
        reset
      };
    }

    return (
      <SearchProvider
        config={{
          apiConnector: connector,
          initialState: {
            resultsPerPage: 10
          },
          trackUrlState: resultsOnly ? false : true, // do not push search query to URL if using resultsOnly
          searchQuery: {
            facets: {
              site: { type: 'value' }
            }
          }
        }}
      >
        <WithSearch mapContextToProps={handleMapContext}>
          {({
            isLoading,
            searchTerm,
            setSearchTerm,
            results,
            trackClickThrough,
            wasSearched,
            reset
          }) => {
            return (
              <SearchBox
                searchTerm={searchTerm}
                trackClickThrough={trackClickThrough}
                setSearchTerm={setSearchTerm}
                results={results}
                wasSearched={wasSearched}
                isLoading={isLoading}
                reset={reset}
                {...this.props}
                useModal={useModal && !resultsOnly} // disable modal if resultsOnly === true
                initialModalOpen={firstRender}
              />
            );
          }}
        </WithSearch>
      </SearchProvider>
    );
  }
}

Search.propTypes = {
  connector: PropTypes.object.isRequired,
  resultsOnly: PropTypes.bool.isRequired,
  useModal: PropTypes.bool.isRequired
};

export default Search;
