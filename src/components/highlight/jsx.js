import Prism from './prism';
import 'prismjs/components/prism-jsx';

function highlightJsx(rawCode) {
  return rawCode ? Prism.highlight(rawCode, Prism.languages['jsx']) : '';
}

export { highlightJsx };
