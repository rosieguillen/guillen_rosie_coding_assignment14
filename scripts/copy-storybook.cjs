const fs = require('fs');
const path = require('path');
const source = path.resolve(__dirname, '../storybook-static');
const target = path.resolve(__dirname, '../build/storybook');
const html = fs.readFileSync(path.join(source, 'index.html'), 'utf8');
if (!/storybook/i.test(html) || /<title>Rosie Guillen/.test(html))
  throw new Error('Storybook entry page is missing or was overwritten.');
const index = JSON.parse(
  fs.readFileSync(path.join(source, 'index.json'), 'utf8'),
);
const titles = new Set(
  Object.values(index.entries).map((entry) => entry.title),
);
if (titles.size !== 14)
  throw new Error(
    'Expected stories for all 13 original components and portfolio compositions.',
  );
fs.cpSync(source, target, { recursive: true });
console.log('Storybook included at /storybook/ with 14 story groups.');
