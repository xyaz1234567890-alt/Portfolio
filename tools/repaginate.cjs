/**
 * Re-paginates statementData.ts to a fixed number of transactions per page.
 * Usage: node tools/repaginate.js [entriesPerPage]
 */
const fs = require('fs');
const path = require('path');

const ENTRIES_PER_PAGE = parseInt(process.argv[2] || '28', 10);
const dataPath = path.join(__dirname, '../src/data/statementData.ts');

const content = fs.readFileSync(dataPath, 'utf8');

// Extract header (everything before pages array)
const pagesStart = content.indexOf('  pages: [');
const pagesEnd = content.lastIndexOf('\n  ]\n};');
const header = content.slice(0, pagesStart);

// Parse all transactions from existing pages
const txRegex = /\{\s*id:\s*"[^"]+"[\s\S]*?\}/g;
const pagesSection = content.slice(pagesStart, pagesEnd + 5);
const transactions = pagesSection.match(txRegex) || [];

console.log(`Found ${transactions.length} transactions`);
console.log(`Re-paginating to ${ENTRIES_PER_PAGE} per page`);

const totalPages = Math.ceil(transactions.length / ENTRIES_PER_PAGE);
const pages = [];

for (let i = 0; i < totalPages; i++) {
  const chunk = transactions.slice(i * ENTRIES_PER_PAGE, (i + 1) * ENTRIES_PER_PAGE);
  const pageNum = i + 1;
  const pageObj = {
    pageNumber: pageNum,
    totalPages,
    transactions: chunk,
  };
  if (pageNum === 1) pageObj.hasOpeningBalance = true;
  if (pageNum === totalPages) pageObj.hasClosingBalance = true;
  pages.push(pageObj);
}

function formatTransaction(tx) {
  return '        ' + tx.replace(/\s+/g, ' ').trim();
}

function formatPage(page, isLast) {
  const lines = [
    '    {',
    `      pageNumber: ${page.pageNumber},`,
    `      totalPages: ${page.totalPages},`,
  ];
  if (page.hasOpeningBalance) lines.push('      hasOpeningBalance: true,');
  if (page.hasClosingBalance) lines.push('      hasClosingBalance: true,');
  lines.push('      transactions: [');
  page.transactions.forEach((tx, idx) => {
    const formatted = formatTransaction(tx);
    lines.push(formatted + (idx < page.transactions.length - 1 ? ',' : ''));
  });
  lines.push('      ]');
  lines.push('    }' + (isLast ? '' : ','));
  return lines.join('\n');
}

const pagesBlock = '  pages: [\n' + pages.map((p, i) => formatPage(p, i === pages.length - 1)).join('\n') + '\n  ]\n};';

const newContent = header + pagesBlock + '\n';
fs.writeFileSync(dataPath, newContent, 'utf8');

console.log(`Done: ${totalPages} pages created`);
pages.forEach((p, i) => {
  console.log(`  Page ${i + 1}: ${p.transactions.length} entries`);
});
