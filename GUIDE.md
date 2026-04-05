# 项目使用指南

## 📚 目录

1. [项目概述](#项目概述)
2. [快速开始](#快速开始)
3. [文件结构](#文件结构)
4. [核心概念](#核心概念)
5. [常见问题](#常见问题)
6. [故障排除](#故障排除)

## 项目概述

这是一个基于 **Remotion** 的视频生成项目，用于将以下资源组合成视频：

- 📝 **字幕文件** (JSON 格式)
- 🔊 **音频文件** (WAV 格式)
- 🖼️ **幻灯片图片** (WEBP 格式)

通过 React 和 Remotion，我们可以以编程的方式生成高质量的视频。

## 快速开始

### 第一步：安装依赖

```bash
npm install
```

### 第二步：启动开发服务器

```bash
npm start
```

这将在 http://localhost:3000 打开 Remotion Studio，你可以：

- 📺 预览视频效果
- 🎬 编辑和调试代码
- 🔍 实时查看更改

### 第三步：渲染视频

选择一个视频进行渲染：

```bash
npm run render-s1    # 渲染 S1 视频
npm run render-s2    # 渲染 S2 视频
npm run render-all   # 渲染所有视频
```

输出的视频文件将保存在 `output/` 目录中。

## 文件结构

```
project-root/
├── 📁 json/                    # 字幕文件
│   ├── S1.json
│   ├── S2.json
│   └── ...
├── 📁 wav/                     # 音频文件
│   ├── S1.wav
│   ├── S2.wav
│   └── ...
├── 📁 slide/                   # 幻灯片图片
│   ├── p01.webp
│   ├── p02.webp
│   └── ...
├── 📁 public/                  # 公共资源（指向上面的目录）
│   ├── json/ -> ../json
│   ├── wav/ -> ../wav
│   └── slide/ -> ../slide
├── 📁 src/                     # 源代码（React/TypeScript）
│   ├── components/             # React 组件
│   │   ├── Subtitle.tsx       # 字幕组件
│   │   └── SlideImage.tsx     # 幻灯片组件
│   ├── compositions/           # Remotion 视频组件
│   │   └── VideoComposition.tsx
│   ├── types/                 # TypeScript 类型
│   │   └── index.ts
│   ├── utils/                 # 工具函数
│   │   └── video.ts
│   └── index.tsx              # 主入口
├── 📁 scripts/                # 渲染脚本
│   ├── render.js              # 单个渲染脚本
│   └── render-all.js          # 批量渲染脚本
├── 📁 output/                 # 输出视频（生成的）
├── package.json               # 项目配置
├── tsconfig.json              # TypeScript 配置
├── remotion.config.ts         # Remotion 配置
└── README.md                  # 项目说明
```

## 核心概念

### 字幕格式

字幕 JSON 文件的结构：

```json
[
  {
    "start": 0.0, // 字幕开始时间（秒）
    "end": 7.12, // 字幕结束时间（秒）
    "text": "字幕文本内容" // 显示的文本
  },
  {
    "start": 7.68,
    "end": 11.68,
    "text": "第二条字幕"
  }
]
```

### 视频配置

在 `src/index.tsx` 中，为每个视频注册一个 Composition：

```typescript
<Composition
  id="S1"  // 视频 ID
  component={VideoComposition}  // 使用的组件
  durationInFrames={1800}  // 总帧数 (60秒 @ 30fps)
  fps={30}  // 帧率
  width={1920}  // 宽度
  height={1080}  // 高度
  defaultProps={{
    videoId: "S1",  // 对应的资源 ID
    slideIndex: 1,  // 幻灯片索引
  }}
/>
```

### 组件系统

#### Subtitle 组件

显示字幕的 React 组件：

- 根据当前帧计算时间
- 查找匹配的字幕
- 以新颖的样式显示

#### SlideImage 组件

显示幻灯片背景的组件：

- 加载 WEBP 图片
- 自动缩放和居中

#### VideoComposition 组件

主视频组件，整合所有元素：

- 加载字幕数据
- 播放音频
- 显示幻灯片和字幕

## 常见问题

### Q: 如何修改字幕样式？

编辑 `src/components/Subtitle.tsx` 文件中的 style 对象：

```typescript
<div
  style={{
    fontSize: 36,  // 字体大小
    color: "white",  // 字体颜色
    backgroundColor: "rgba(0, 0, 0, 0.75)",  // 背景颜色
    // ... 其他样式
  }}
>
```

### Q: 如何改变视频分辨率？

编辑 `remotion.config.ts`：

```typescript
Config.setHeight(1080); // 高度
Config.setWidth(1920); // 宽度
```

### Q: 如何改变视频帧率？

编辑 `remotion.config.ts`：

```typescript
Config.setFrameRate(60); // 改为 60fps
```

### Q: 如何添加新的视频？

1. 将音频放在 `wav/` 目录：`S16.wav`
2. 将字幕放在 `json/` 目录：`S16.json`
3. 在 `src/utils/video.ts` 中的 `VIDEOS_CONFIG` 数组添加 `"S16"`
4. 删除 `node_modules/.cache` 目录
5. 重启开发服务器

## 故障排除

### 问题：字幕不显示

**可能的原因：**

- 字幕 JSON 文件格式错误
- 时间戳范围不正确
- 路径配置错误

**解决方案：**

1. 检查 `public/json/` 目录
2. 验证 JSON 格式是否正确
3. 查看浏览器控制台的错误信息

### 问题：音频不同步

**可能的原因：**

- 音频文件损坏
- 帧率设置不正确
- 字幕遇到了停顿

**解决方案：**

1. 检查 WAV 文件是否完整
2. 确认帧率为 30fps
3. 尝试重置开发服务器

### 问题：内存不足

**可能的原因：**

- 并发渲染过多
- 图片分辨率太高

**解决方案：**

1. 减少并发数：编辑 `scripts/render-all.js`
2. 检查图片分辨率
3. 关闭其他应用程序

### 问题：无法启动开发服务器

**可能的原因：**

- 端口 3000 被占用
- Node.js 版本不兼容

**解决方案：**

1. 检查 Node.js 版本：`node --version` (需要 16+)
2. 更改端口：`REACT_APP_PORT=3001 npm start`
3. 清除缓存：`rm -rf node_modules/.cache`

## 性能优化建议

1. **减少字幕数量** - 只显示必要的字幕
2. **优化图片** - 使用 WebP 格式压缩
3. **调整并发数** - 根据 CPU 和内存调整
4. **使用 SSD** - 加快文件 I/O 速度

## 进阶用法

### 自定义字幕样式

在 `Subtitle.tsx` 中修改样式对象。

### 添加过渡效果

导入 Remotion 的 Spring 和 interpolate：

```typescript
import { spring, useCurrentFrame } from "remotion";
```

### 添加音乐或背景音

使用 `<Audio>` 组件添加额外的音轨。

## 资源链接

- 📖 [Remotion 官方文档](https://www.remotion.dev/)
- ⚛️ [React 文档](https://react.dev/)
- 📘 [TypeScript 文档](https://www.typescriptlang.org/)
- 📦 [NPM 包管理](https://www.npmjs.com/)

## 支持

遇到问题？请：

1. 查看控制台错误信息
2. 检查 README.md 和本指南
3. 查看 Remotion 官方文档

---

**祝你使用愉快！** 🎬✨
