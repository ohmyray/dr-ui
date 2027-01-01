// Batfish 3's client runtime reads `hydrateRoot` and `createRoot` from
// `react-dom`, but React 19 only exposes them from `react-dom/client`.
// Attach them to the root `react-dom` module for the client bundle. Export the
// ReactDOM object before requiring the client entry so its internal
// `require('react-dom')` resolves back to the initialized object instead of
// hitting a circular import.
const ReactDOM = require('../../node_modules/react-dom/index.js');

module.exports = ReactDOM;

const ReactDOMClient = require('../../node_modules/react-dom/client.js');

module.exports.createRoot = ReactDOMClient.createRoot;
module.exports.hydrateRoot = ReactDOMClient.hydrateRoot;
