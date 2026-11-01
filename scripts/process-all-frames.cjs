const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const sharp = require('sharp');

const ZIP_PATH = path.resolve('public/assets/aistudio/ezgif-1c72976132cb1741-jpg_261a7afe.zip');
const TMP_RAW_DIR = '/tmp/nfc_raw_frames';
const OUTPUT_DIR = path.resolve('public/frames');

if (!fs.existsSync(TMP_RAW_DIR)) {
  fs.mkdirSync(TMP_RAW_DIR, { recursive: true });
}
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Unzip if needed
const existingRaw = fs.existsSync(TMP_RAW_DIR) ? fs.readdirSync(TMP_RAW_DIR).filter(f => f.endsWith('.jpg')) : [];
if (existingRaw.length < 300) {
  console.log('Unzipping frames into tmp...');
  execSync(`unzip -q -o "${ZIP_PATH}" -d "${TMP_RAW_DIR}"`);
}

const allFiles = fs.readdirSync(TMP_RAW_DIR)
  .filter(f => f.endsWith('.jpg'))
  .sort();

console.log(`Found ${allFiles.length} raw frames.`);

// 151 frames (step = 2, from 001 to 300)
const selectedFrames = [];
const STEP = 2;
for (let i = 0; i < allFiles.length; i += STEP) {
  selectedFrames.push(allFiles[i]);
}
if (selectedFrames[selectedFrames.length - 1] !== allFiles[allFiles.length - 1]) {
  selectedFrames.push(allFiles[allFiles.length - 1]);
}

console.log(`Processing ${selectedFrames.length} selected frames at 1440x810 (High Fidelity WebP)...`);

async function matFrame(inputPath, outputPath) {
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;

  function getP(x, y) {
    const idx = (y * w + x) * 3;
    return [data[idx], data[idx + 1], data[idx + 2]];
  }

  // Sample corner background colors (inside clean margins)
  const p00 = getP(5, 5);
  const p10 = getP(w - 6, 5);
  const p01 = getP(5, h - 6);
  const p11 = getP(w - 6, h - 6);

  const out = Buffer.alloc(w * h * 4);

  for (let y = 0; y < h; y++) {
    const v = y / (h - 1);
    const invV = 1 - v;

    for (let x = 0; x < w; x++) {
      const u = x / (w - 1);
      const invU = 1 - u;

      // Accurate bilinear interpolation of background gradient
      const bgR = invU * invV * p00[0] + u * invV * p10[0] + invU * v * p01[0] + u * v * p11[0];
      const bgG = invU * invV * p00[1] + u * invV * p10[1] + invU * v * p01[1] + u * v * p11[1];
      const bgB = invU * invV * p00[2] + u * invV * p10[2] + invU * v * p01[2] + u * v * p11[2];

      const i3 = (y * w + x) * 3;
      const i4 = (y * w + x) * 4;

      const r = data[i3];
      const g = data[i3 + 1];
      const b = data[i3 + 2];

      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      const d = Math.hypot(dr, dg, db);

      // Clean background threshold
      if (d <= 7.0) {
        out[i4] = 0;
        out[i4 + 1] = 0;
        out[i4 + 2] = 0;
        out[i4 + 3] = 0;
      } else if (d >= 22.0) {
        // 100% solid foreground - preserve exact original card RGB
        out[i4] = r;
        out[i4 + 1] = g;
        out[i4 + 2] = b;
        out[i4 + 3] = 255;
      } else {
        // Smooth anti-aliased edge / soft transition
        const t = (d - 7.0) / (22.0 - 7.0);
        const st = t * t * (3 - 2 * t); // smoothstep
        const alpha = Math.round(st * 255);

        // Un-matte the color against the background so it composites cleanly over #FAF9F5
        const fgR = Math.max(0, Math.min(255, Math.round((r - (1 - st) * bgR) / st)));
        const fgG = Math.max(0, Math.min(255, Math.round((g - (1 - st) * bgG) / st)));
        const fgB = Math.max(0, Math.min(255, Math.round((b - (1 - st) * bgB) / st)));

        out[i4] = fgR;
        out[i4 + 1] = fgG;
        out[i4 + 2] = fgB;
        out[i4 + 3] = alpha;
      }
    }
  }

  // 1440x810 resolution with quality: 92 for crisp retina rendering
  await sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .resize(1440, 810)
    .webp({ quality: 92, alphaQuality: 100, effort: 4 })
    .toFile(outputPath);
}

async function run() {
  const BATCH_SIZE = 8;
  const startTime = Date.now();

  for (let i = 0; i < selectedFrames.length; i += BATCH_SIZE) {
    const chunk = selectedFrames.slice(i, i + BATCH_SIZE);
    await Promise.all(chunk.map((fileName, idx) => {
      const frameIdx = i + idx;
      const padded = String(frameIdx).padStart(3, '0');
      const inPath = path.join(TMP_RAW_DIR, fileName);
      const outPath = path.join(OUTPUT_DIR, `frame_${padded}.webp`);
      return matFrame(inPath, outPath);
    }));
    process.stdout.write(`Processed ${Math.min(i + BATCH_SIZE, selectedFrames.length)}/${selectedFrames.length} frames...\r`);
  }

  const manifest = {
    totalFrames: selectedFrames.length,
    width: 1440,
    height: 810,
    prefix: '/frames/frame_',
    ext: '.webp'
  };

  fs.writeFileSync(path.join(OUTPUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log(`\nAll ${selectedFrames.length} frames processed in ${((Date.now() - startTime) / 1000).toFixed(1)}s!`);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
