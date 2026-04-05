import { Config } from "@remotion/cli/config";

// Config v4.0 API 更新
// Config.setVideoImageFormat("png");
// Config.setCodec("h264");
// Config.setPixelFormat("yuv420p");
// Config.setFrameRate(30);
// Config.setCrf(18);
// Config.setHeight(1080);
// Config.setWidth(1920);

export const videoConfig = {
  fps: 30,
  width: 1920,
  height: 1080,
  durationInFrames: 1800 // 默认 60 秒，30fps
};
