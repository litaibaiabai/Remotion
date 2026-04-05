const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

let videoIds = ["P1"];

const outputDir = path.join(__dirname, "../output");

// 创建输出目录
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log("开始渲染所有视频...\n");

// Generate synchronous video config module for remotion CLI
try {
  const generatedDir = path.join(__dirname, "../src/generated");
  if (!fs.existsSync(generatedDir)) {
    fs.mkdirSync(generatedDir, { recursive: true });
  }

  const fps = 30;
  const slideDir = path.join(__dirname, "../public/slide");
  const wavDir = path.join(__dirname, "../public/wav");
  let slideCount = 1;
  let wavCount = 1;
  try {
    const files = fs.readdirSync(slideDir);
    slideCount = files.filter((f) => /^p\d{2}\.webp$/.test(f)).length || 1;
  } catch (e) {
    // ignore
  }
  try {
    const files = fs.readdirSync(wavDir);
    wavCount = files.filter((f) => /\.wav$/i.test(f)).length || 1;
  } catch (e) {
    // ignore
  }
  const pageCount = Math.max(1, Math.min(slideCount, wavCount));
  videoIds = Array.from({ length: pageCount }, (_, i) => `P${i + 1}`);
  console.log(`Detected ${slideCount} slides, ${wavCount} wav files, using pageCount=${pageCount}.`);

  const configs = {};
  videoIds.forEach((videoId) => {
    let totalDuration = 60;
    try {
      const jsonPath = path.join(__dirname, `../public/json/${videoId}.json`);
      if (fs.existsSync(jsonPath)) {
        const raw = fs.readFileSync(jsonPath, "utf8");
        const subs = JSON.parse(raw);
        if (subs && subs.length > 0) {
          const maxEnd = subs.reduce((m, item) => Math.max(m, item.end || 0), 0);
          if (maxEnd > 0) totalDuration = maxEnd;
        }
      }
    } catch (e) {
      // ignore
    }

    configs[videoId] = {
      durationInFrames: Math.ceil(totalDuration * fps),
      fps,
      slideCount: pageCount,
      totalDuration
    };
  });

  const outPath = path.join(generatedDir, "video-config.ts");
  const fileContent = `export const SYNC_VIDEO_CONFIGS = ${JSON.stringify(configs, null, 2)} as const;\n`;
  fs.writeFileSync(outPath, fileContent, "utf8");
  console.log("Generated src/generated/video-config.ts for synchronous rendering.");
} catch (e) {
  console.warn("Failed to generate sync video config:", e);
}

videoIds.forEach((videoId) => {
  const outputFile = path.join(outputDir, `${videoId}.mp4`);
  console.log(`正在渲染 ${videoId}...`);

  try {
    execSync(`npx remotion render src/index.tsx ${videoId} ${outputFile} --concurrency=4`, {
      stdio: "inherit",
      cwd: path.join(__dirname, "..")
    });
    console.log(`✓ ${videoId} 渲染完成\n`);
  } catch (error) {
    console.error(`✗ ${videoId} 渲染失败:`, error.message);
  }
});

console.log("所有视频渲染完成！");
