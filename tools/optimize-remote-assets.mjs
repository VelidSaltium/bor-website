import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const rootDir = process.cwd();
const remoteDir = path.join(rootDir, 'public', 'assets', 'remote');
const fontDir = path.join(rootDir, 'public', 'assets', 'fonts');

const imageTasks = [
  { input: 'main-logo.png', output: 'main-logo.webp', width: 823, options: { quality: 96, effort: 6, nearLossless: true } },
  { input: 'badge-symbol.png', output: 'badge-symbol.webp', width: 635, options: { quality: 96, effort: 6, nearLossless: true } },
  { input: 'lore-section-bg.png', output: 'lore-section-bg.webp', width: 640, options: { quality: 92, effort: 6 } },
  { input: 'lore-main.png', output: 'lore-main.webp', width: 640, options: { quality: 95, effort: 6, nearLossless: true } },
  { input: 'finn-card.png', output: 'finn-card.webp', width: 369, options: { quality: 94, effort: 6, nearLossless: true } },
  { input: 'character-section-bg.png', output: 'character-section-bg.webp', width: 639, options: { quality: 92, effort: 6 } },
  { input: 'bmftr.jpg', output: 'bmftr.webp', width: 850, options: { quality: 86, effort: 6 } },
  { input: 'saltium-games-logo.webp', output: 'saltium-games-logo-local.webp', width: 512, options: { quality: 90, effort: 6, nearLossless: true } },
  { input: 'camp-bg.png', output: 'camp-bg.webp', width: 2560, options: { quality: 82, effort: 6 } },
  { input: 'exploration.png', output: 'exploration.webp', width: 401, options: { quality: 92, effort: 6, nearLossless: true } },
  { input: 'narrative.png', output: 'narrative.webp', width: 402, options: { quality: 92, effort: 6, nearLossless: true } },
  { input: 'magitech.png', output: 'magitech.webp', width: 398, options: { quality: 92, effort: 6, nearLossless: true } },
  { input: 'boss.png', output: 'boss.webp', width: 394, options: { quality: 92, effort: 6, nearLossless: true } },
  { input: 'shrine.png', output: 'shrine.webp', width: 272, options: { quality: 94, effort: 6, nearLossless: true } },
  ...Array.from({ length: 12 }, (_, index) => ({
    input: `gallery-${index + 1}.jpg`,
    output: `gallery-${index + 1}.webp`,
    width: 1600,
    options: { quality: 78, effort: 6 },
  })),
];

const fontCssInput = path.join(fontDir, 'google-fonts-modern.css');
const fontCssOutput = path.join(fontDir, 'fonts.css');

const fontFiles = [
  'https://fonts.gstatic.com/s/cinzel/v26/8vIJ7ww63mVu7gt7-GT7LEc.woff2',
  'https://fonts.gstatic.com/s/cinzel/v26/8vIJ7ww63mVu7gt79mT7.woff2',
  'https://fonts.gstatic.com/s/cinzeldecorative/v19/daaHSScvJGqLYhG8nNt8KPPswUAPniZoadlKSTG7lQ.woff2',
  'https://fonts.gstatic.com/s/cinzeldecorative/v19/daaHSScvJGqLYhG8nNt8KPPswUAPniZoadlESTE.woff2',
  'https://fonts.gstatic.com/s/cinzeldecorative/v19/daaHSScvJGqLYhG8nNt8KPPswUAPniZQa9lKSTG7lQ.woff2',
  'https://fonts.gstatic.com/s/cinzeldecorative/v19/daaHSScvJGqLYhG8nNt8KPPswUAPniZQa9lESTE.woff2',
  'https://fonts.gstatic.com/s/plusjakartasans/v12/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko40yyygA.woff2',
  'https://fonts.gstatic.com/s/plusjakartasans/v12/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko20yw.woff2',
];

function fileNameFromUrl(url) {
  return new URL(url).pathname.split('/').pop();
}

async function optimizeImages() {
  for (const task of imageTasks) {
    const inputPath = path.join(remoteDir, task.input);
    const outputPath = path.join(remoteDir, task.output);

    let pipeline = sharp(inputPath, { animated: false }).rotate();
    if (task.width) {
      pipeline = pipeline.resize({ width: task.width, withoutEnlargement: true });
    }

    if (task.output.endsWith('.webp')) {
      pipeline = pipeline.webp(task.options);
    } else {
      pipeline = pipeline.jpeg({ quality: 82, mozjpeg: true });
    }

    await pipeline.toFile(outputPath);
  }
}

async function rewriteFontCss() {
  let css = await fs.readFile(fontCssInput, 'utf8');
  for (const url of fontFiles) {
    css = css.replaceAll(url, `/assets/fonts/${fileNameFromUrl(url)}`);
  }
  await fs.writeFile(fontCssOutput, css, 'utf8');
}

async function printSummary() {
  const files = await fs.readdir(remoteDir);
  const stats = await Promise.all(
    files.map(async (file) => {
      const fullPath = path.join(remoteDir, file);
      const stat = await fs.stat(fullPath);
      return { file, size: stat.size };
    }),
  );

  const summary = stats
    .filter((entry) => entry.file.endsWith('.webp'))
    .sort((a, b) => b.size - a.size)
    .slice(0, 10);

  console.log('Largest optimized assets:');
  for (const entry of summary) {
    console.log(`${entry.file} ${(entry.size / 1024).toFixed(1)} KB`);
  }
}

await optimizeImages();
await rewriteFontCss();
await printSummary();

