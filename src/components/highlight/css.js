import Prism from './prism';

function highlightCss(rawCode) {
  return rawCode ? Prism.highlight(rawCode, Prism.languages['css']) : '';
}

export { highlightCss };
