import Prism from 'prismjs';

// Highlighting is performed explicitly by the exported helpers. Without this
// flag, Prism runs highlightAll() on DOMContentLoaded and rewrites code blocks
// that were already rendered by rehype-prism during SSR/build, causing
// hydration mismatches when the two Prism configurations differ.
Prism.manual = true;

export default Prism;
