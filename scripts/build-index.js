const { existsSync, mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { dirname, join } = require('node:path');

const root = join(__dirname, '..');
const pages = [
  { output: 'index.html', template: 'index.template.html', sections: 'sections' },
  { output: 'en/index.html', template: 'index.template.en.html', sections: 'sections/en' },
];
const sectionFiles = [
  '01-profile.html',
  '02-about.html',
  '02-tech-marquee.html',
  '03-experience.html',
  '04-skills.html',
  '06-projects.html',
  '08-contact.html',
];

function readSource(...parts) {
  return readFileSync(join(root, ...parts), 'utf8').replace(/\r\n/g, '\n');
}

function buildPage(page) {
  const template = readSource(page.template);
  const parts = template.split(/^    <!-- SECTIONS -->$/m);
  if (parts.length !== 2) {
    throw new Error(`${page.template} cần đúng một dòng đánh dấu <!-- SECTIONS -->.`);
  }

  const sections = sectionFiles.map((file) => {
    return readSource(page.sections, file).trimEnd().replace(/^(?=.)/gm, '    ');
  });
  return parts.join(sections.join('\n\n'));
}

// projects.json viết tay, nên kiểm tra danh sách tên khớp với các thẻ dự án.
function checkProjects() {
  const cards = [...readSource('sections', '06-projects.html').matchAll(/<h3>(.*?)<\/h3>/g)]
    .map((match) => match[1].replace(/&amp;/g, '&'));
  const names = JSON.parse(readSource('projects.json')).projects.map((project) => project.name);
  if (JSON.stringify(cards) !== JSON.stringify(names)) {
    throw new Error('projects.json không khớp tên hoặc thứ tự dự án trong sections/06-projects.html.');
  }
}

try {
  const args = process.argv.slice(2);
  const check = args[0] === '--check';
  if (args.length !== (check ? 1 : 0)) {
    throw new Error('Cách dùng: node scripts/build-index.js [--check]');
  }

  checkProjects();
  for (const page of pages) {
    const path = join(root, page.output);
    const output = buildPage(page);
    const current = existsSync(path) ? readFileSync(path, 'utf8') : null;

    if (output === current) {
      console.log(`${page.output} đã đồng bộ.`);
    } else if (check) {
      throw new Error(`${page.output} chưa đồng bộ. Hãy chạy node scripts/build-index.js.`);
    } else {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, output);
      console.log(`Đã cập nhật ${page.output}.`);
    }
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
