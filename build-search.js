const fs = require('fs');

const SEARCH_TEMPLATE = './search-template.html';
const SEARCH_OUTPUT = './search.html';

// Copy template to output (data is loaded dynamically via fetch)
console.log('Building search.html...');
let html = fs.readFileSync(SEARCH_TEMPLATE, 'utf-8');
fs.writeFileSync(SEARCH_OUTPUT, html);
console.log(`\n✓ Built ${SEARCH_OUTPUT} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
console.log('  Dictionary data is loaded dynamically from dictionary-output.json on each page load.');
