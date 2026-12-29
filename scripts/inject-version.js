const fs = require('fs');
const path = require('path');

const packageJson = require('../package.json');
const indexPath = path.join(__dirname, '../src/index.html');

let html = fs.readFileSync(indexPath, 'utf8');

const metaTag = `<meta name="application-version" content="${packageJson.version}">`;

if (/<meta\s+name=["']application-version["'][^>]*>/i.test(html)) {
  html = html.replace(
    /<meta\s+name=["']application-version["'][^>]*>/gi,
    metaTag
  );
} else {
  html = html.replace(
    /<head[^>]*>/i,
    match => `${match}\n  ${metaTag}`
  );
}

fs.writeFileSync(indexPath, html);

console.log(`Application version: ${packageJson.version}`);
