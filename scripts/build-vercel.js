const { execFileSync } = require('node:child_process');
const { copyFileSync, mkdirSync, mkdtempSync, renameSync, rmSync } = require('node:fs');
const { dirname, join } = require('node:path');

const root = join(__dirname, '..');
const output = join(root, 'dist');
const publicFiles = [
  'index.html',
  'en/index.html',
  'case-study-marketing.html',
  'en/case-study-marketing.html',
  'projects.json',
  'script.js',
  'css/base.css',
  'css/components.css',
  'css/responsive.css',
  'images/avatar.jpg',
  'images/logo-icon.png',
  'images/marketing-analysis.png',
  'images/portfolio.png',
  'images/auto-data-pipeline.png',
  'images/hoa-don-xang.png',
  'images/retention-revenue-analysis.png',
  'images/ai-agent-aura.png',
  'images/social-preview.png',
  '[CV_NguyenQuocDat]-DataAnalyst.pdf',
];

execFileSync(process.execPath, [join(__dirname, 'build-index.js'), '--check'], { stdio: 'inherit' });

const staging = mkdtempSync(join(root, '.portfolio-dist-'));
try {
  for (const file of publicFiles) {
    const destination = join(staging, file);
    mkdirSync(dirname(destination), { recursive: true });
    copyFileSync(join(root, file), destination);
  }

  rmSync(output, { recursive: true, force: true });
  renameSync(staging, output);
  console.log(`Đã đóng gói ${publicFiles.length} tệp công khai vào dist/.`);
} finally {
  rmSync(staging, { recursive: true, force: true });
}
