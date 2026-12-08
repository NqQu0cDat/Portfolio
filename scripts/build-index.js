const { existsSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const indexPath = join(root, 'index.html');
const sectionFiles = [
  '01-profile.html',
  '02-about.html',
  '02-tech-marquee.html',
  '03-experience.html',
  '04-skills.html',
  '05-dashboard.html',
  '06-projects.html',
  '08-contact.html',
];

function readSource(...parts) {
  return readFileSync(join(root, ...parts), 'utf8').replace(/\r\n/g, '\n');
}

function buildIndex() {
  const template = readSource('index.template.html');
  const parts = template.split(/^    <!-- SECTIONS -->$/m);
  if (parts.length !== 2) {
    throw new Error('index.template.html cần đúng một dòng đánh dấu <!-- SECTIONS -->.');
  }

  const sections = sectionFiles.map((file) => {
    return readSource('sections', file).trimEnd().replace(/^(?=.)/gm, '    ');
  });
  return parts.join(sections.join('\n\n'));
}

try {
  const args = process.argv.slice(2);
  const check = args[0] === '--check';
  if (args.length !== (check ? 1 : 0)) {
    throw new Error('Cách dùng: node scripts/build-index.js [--check]');
  }

  const output = buildIndex();
  const current = existsSync(indexPath) ? readFileSync(indexPath, 'utf8') : null;

  if (output === current) {
    console.log('index.html đã đồng bộ.');
  } else if (check) {
    throw new Error('index.html chưa đồng bộ. Hãy chạy node scripts/build-index.js.');
  } else {
    writeFileSync(indexPath, output);
    console.log('Đã cập nhật index.html.');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
