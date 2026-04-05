const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const videoId = process.argv[2] || "P1";
const outputDir = path.join(__dirname, "../output");
const outputFile = path.join(outputDir, `${videoId}.mp4`);

// 创建输出目录
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log(`开始渲染视频: ${videoId}\n`);

try {
  execSync(`npx remotion render src/index.tsx ${videoId} ${outputFile} --concurrency=4`, {
    stdio: "inherit",
    cwd: path.join(__dirname, "..")
  });
  console.log(`\n✓ 视频渲染完成: ${outputFile}`);
} catch (error) {
  console.error(`✗ 视频渲染失败:`, error.message);
  process.exit(1);
}
