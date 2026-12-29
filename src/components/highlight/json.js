import Prism from './prism';
import 'prismjs/components/prism-json';

function highlightJson(rawCode) {
  return rawCode ? Prism.highlight(rawCode, Prism.languages['json']) : '';
}

export { highlightJson };
