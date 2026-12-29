import Prism from './prism';

function highlightHtml(rawCode) {
  return rawCode ? Prism.highlight(rawCode, Prism.languages['html']) : '';
}

export { highlightHtml };
