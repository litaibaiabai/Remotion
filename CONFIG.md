# 配置自定义选项

本文档说明如何根据需要自定义项目配置。

## Remotion 配置 (`remotion.config.ts`)

### 分辨率

```typescript
// 标准 Full HD
Config.setHeight(1080);
Config.setWidth(1920);

// 4K
Config.setHeight(2160);
Config.setWidth(3840);

// 竖屏
Config.setHeight(1920);
Config.setWidth(1080);
```

### 帧率

```typescript
// 标准帧率
Config.setFrameRate(30); // 30fps

// 高帧率
Config.setFrameRate(60); // 60fps

// 电影帧率
Config.setFrameRate(24); // 24fps
```

### 编码质量

```typescript
// CRF (质量参数，越低质量越高，但文件越大)
Config.setCrf(18); // 高质量
Config.setCrf(23); // 中等质量
Config.setCrf(28); // 低质量

// 编码器
Config.setCodec("h264"); // H.264 (通用)
Config.setCodec("vp8"); // VP8 (WebM)
Config.setCodec("prores"); // ProRes (高质量)
```

### 像素格式

```typescript
// YUV 420 (标准)
Config.setPixelFormat("yuv420p");

// YUV 422 (更好的色彩)
Config.setPixelFormat("yuv422p");

// YUV 444 (最佳色彩)
Config.setPixelFormat("yuv444p");
```

### 图片格式

```typescript
Config.setVideoImageFormat("png"); // PNG (无损)
Config.setVideoImageFormat("jpeg"); // JPEG (有损)
Config.setVideoImageFormat("webp"); // WebP (有损)
```

## 字幕自定义 (`src/components/Subtitle.tsx`)

### 调整字体

```typescript
style={{
  fontSize: 48,           // 字体大小（像素）
  fontFamily: "Arial",    // 字体族
  fontWeight: "bold",     // 字体粗度: normal, bold, 100-900
  fontStyle: "normal",    // 字体斜度: normal, italic, oblique
  letterSpacing: "2px",   // 字母间距
  lineHeight: 1.6,        // 行高
}}
```

### 调整背景

```typescript
style={{
  backgroundColor: "rgba(0, 0, 0, 0.8)",  // 黑色半透明
  backgroundColor: "#FF0000",              // 纯颜色
  borderRadius: 16,                       // 圆角
  padding: "30px 50px",                   // 内边距
  border: "2px solid white",              // 边框
  boxShadow: "0 4px 20px rgba(0,0,0,0.5)" // 阴影
}}
```

### 调整位置

```typescript
<AbsoluteFill
  style={{
    justifyContent: "flex-end",    // 水平: flex-start, center, flex-end
    alignItems: "center",          // 垂直: flex-start, center, flex-end
    paddingBottom: 100,            // 距离底部
    paddingLeft: 50,               // 距离左侧
    paddingRight: 50,              // 距离右侧
  }}
>
```

## 幻灯片自定义 (`src/components/SlideImage.tsx`)

### 调整图片显示方式

```typescript
style={{
  objectFit: "cover",      // cover, contain, fill, scale-down
  objectPosition: "center", // 更改对齐方式
  opacity: 0.8,            // 透明度
}}
```

## 视频组合设置 (`src/compositions/VideoComposition.tsx`)

### 调整视频时长

在 `src/index.tsx` 中：

```typescript
<Composition
  id="S1"
  component={VideoComposition}
  durationInFrames={1800}  // 时长 = durationInFrames / fps
  fps={30}                 // 1800 / 30 = 60 秒
/>
```

### 计算时长

- 30 秒：900 帧（900 / 30 = 30）
- 60 秒：1800 帧（1800 / 30 = 60）
- 90 秒：2700 帧（2700 / 30 = 90）
- 120 秒：3600 帧（3600 / 30 = 120）

## 环境变量 (`.env` 文件)

创建 `.env` 文件来设置环境变量：

```bash
# 渲染并发数
REMOTION_CONCURRENCY=4

# 日志级别 (verbose, info, warn, error)
REMOTION_LOG_LEVEL=info

# 临时文件目录
REMOTION_CACHE_DIR=./.remotion-cache

# 输出格式
REMOTION_OUTPUT_FORMAT=h264-ts
```

## 批量渲染配置 (`scripts/render-all.js`)

### 调整并发数

```javascript
// 减少并发数（更省内存）
`npx remotion render src/index.tsx ${videoId} ${outputFile} --concurrency=2`
// 增加并发数（更快速）
`npx remotion render src/index.tsx ${videoId} ${outputFile} --concurrency=8`;
```

### 调整输出质量

```javascript
// 添加 CRF 参数
`npx remotion render ... --crf=18` // 高质量
`npx remotion render ... --crf=28`; // 低质量
```

## 高级场景

### 针对 Web 优化

```typescript
// remotion.config.ts
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setCrf(23); // 平衡质量和文件大小
Config.setFrameRate(30);
```

### 针对社交媒体优化

```typescript
// YouTube/抖音
Config.setHeight(1080);
Config.setWidth(1920);
Config.setFrameRate(30);
Config.setCrf(18);

// Instagram 故事
Config.setHeight(1920);
Config.setWidth(1080);
```

### 针对存档优化

```typescript
// 最高质量
Config.setCodec("prores");
Config.setPixelFormat("yuv444p");
Config.setCrf(0); // 无损
Config.setFrameRate(60);
```

## 性能调优建议

| 配置           | 性能   | 质量 | 文件大小 |
| -------------- | ------ | ---- | -------- |
| CRF 28 + 30fps | ⚡⚡⚡ | 低   | 小       |
| CRF 23 + 30fps | ⚡⚡   | 中   | 中       |
| CRF 18 + 30fps | ⚡     | 高   | 大       |
| CRF 18 + 60fps | 🐌     | 高   | 很大     |

## 故障排除

### 问题：渲染速度太慢

- 降低质量：`Config.setCrf(28)`
- 降低帧率：`Config.setFrameRate(24)`
- 减少并发数
- 关闭其他应用

### 问题：输出文件太大

- 增加 CRF：`Config.setCrf(28)`
- 减少分辨率
- 使用 VP8 编码器

### 问题：质量不满意

- 降低 CRF：`Config.setCrf(18)`
- 增加分辨率
- 使用 ProRes 编码器
- 增加帧率到 60fps

---

更多配置选项请查看 [Remotion 官方文档](https://www.remotion.dev/)
