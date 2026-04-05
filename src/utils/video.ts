import { SubtitleItem } from "../types/index";
import { staticFile } from "remotion";
import { getSubtitles } from "./subtitles-loader";

export const VIDEOS_CONFIG = ["P1"];

/**
 * 加载字幕数据
 */
// Note: prefer using getSubtitles from ./subtitles-loader which uses staticFile

/**
 * 获取音频时长（秒）
 */
export const getAudioDuration = async (videoId: string): Promise<number> => {
  return new Promise((resolve) => {
    const audio = new Audio(`/wav/${videoId}.wav`);
    audio.addEventListener("loadedmetadata", () => {
      resolve(audio.duration);
    });
    audio.addEventListener("error", () => {
      resolve(60); // 默认 60 秒
    });
  });
};

/**
 * 统计 public/slide 下的幻灯片数量
 */
export const countSlides = async (maxCheck = 99): Promise<number> => {
  // If running in Node (no window), read from filesystem for reliable counts
  if (typeof window === "undefined") {
    try {
      // Use eval('require') so webpack won't try to bundle these modules for browser builds
      // eslint-disable-next-line no-eval
      const req: any = eval("require");
      const fs = req("fs");
      const path = req("path");
      const slideDir = path.join(process.cwd(), "public", "slide");
      const files = fs.readdirSync(slideDir);
      const matches = files.filter((f: string) => /^p\d{2}\.webp$/.test(f));

      return matches.length || 1;
    } catch (e) {
      // fallback to network check below
    }
  }

  let count = 0;
  for (let i = 1; i <= maxCheck; i++) {
    const name = i < 10 ? `p0${i}` : `p${i}`;
    try {
      const url = staticFile(`slide/${name}.webp`);
      const res = await fetch(url);
      if (res.ok) {
        count = i;
      } else {
        break;
      }
    } catch (e) {
      break;
    }
  }
  return count || 1;
};

export const countWavs = async (maxCheck = 99): Promise<number> => {
  if (typeof window === "undefined") {
    return countWavsSync();
  }

  let count = 0;
  for (let i = 1; i <= maxCheck; i++) {
    try {
      const url = staticFile(`wav/P${i}.wav`);
      const res = await fetch(url);
      if (res.ok) {
        count = i;
      } else {
        break;
      }
    } catch (e) {
      break;
    }
  }
  return count || 1;
};

/**
 * 通过字幕文件计算总时长（优先），否则回退到音频时长
 */
export const getDurationSeconds = async (videoId: string): Promise<number> => {
  // If running in Node, try to read the json directly from disk (faster and reliable)
  if (typeof window === "undefined") {
    try {
      // Use eval('require') so webpack won't try to bundle these modules for browser builds
      // eslint-disable-next-line no-eval
      const req: any = eval("require");
      const fs = req("fs");
      const path = req("path");
      const jsonPath = path.join(process.cwd(), "public", "json", `${videoId}.json`);
      if (fs.existsSync(jsonPath)) {
        const raw = fs.readFileSync(jsonPath, "utf8");
        const subs: SubtitleItem[] = JSON.parse(raw);
        if (subs && subs.length > 0) {
          const maxEnd = subs.reduce((m, item) => Math.max(m, item.end || 0), 0);
          if (maxEnd > 0) return maxEnd;
        }
      }
    } catch (e) {
      // fallthrough to browser approach
    }
  }

  try {
    const subs = await getSubtitles(videoId);
    if (subs && subs.length > 0) {
      const maxEnd = subs.reduce((m, item) => Math.max(m, item.end || 0), 0);
      if (maxEnd > 0) {
        return maxEnd;
      }
    }
  } catch (e) {
    // ignore and fallback
  }

  // fallback to audio duration (browser-only)
  try {
    return await getAudioDuration(videoId);
  } catch (e) {
    return 60;
  }
};

/**
 * 计算视频总帧数
 */
export const calculateDurationFrames = (durationInSeconds: number, fps: number = 30): number => {
  return Math.ceil(durationInSeconds * fps);
};

/**
 * Synchronous helpers for Node builds (used by remotion CLI to list compositions).
 * These use runtime require via eval to avoid bundling in browser.
 */
export const countSlidesSync = (slideDirOverride?: string): number => {
  try {
    // eslint-disable-next-line no-eval
    const req: any = eval("require");
    const fs = req("fs");
    const path = req("path");
    const slideDir = slideDirOverride || path.join(process.cwd(), "public", "slide");
    const files = fs.readdirSync(slideDir);
    const matches = files.filter((f: string) => /^p\d{2}\.webp$/.test(f));
    return matches.length || 1;
  } catch (e) {
    return 1;
  }
};

export const countWavsSync = (wavDirOverride?: string): number => {
  try {
    // eslint-disable-next-line no-eval
    const req: any = eval("require");
    const fs = req("fs");
    const path = req("path");
    const wavDir = wavDirOverride || path.join(process.cwd(), "public", "wav");
    const files = fs.readdirSync(wavDir);
    const matches = files.filter((f: string) => /\.wav$/i.test(f));
    return matches.length || 1;
  } catch (e) {
    return 1;
  }
};

/**
 * 页面数量由 slide 与 wav 两个目录共同决定，取两者最小值避免越界。
 */
export const countPagesSync = (slideDirOverride?: string, wavDirOverride?: string): number => {
  const slideCount = countSlidesSync(slideDirOverride);
  const wavCount = countWavsSync(wavDirOverride);
  return Math.max(1, Math.min(slideCount, wavCount));
};

export const countPages = async (): Promise<number> => {
  // Node 环境可直接读取文件系统，保证与渲染一致
  if (typeof window === "undefined") {
    return countPagesSync();
  }

  const [slideCount, wavCount] = await Promise.all([countSlides(), countWavs()]);
  return Math.max(1, Math.min(slideCount, wavCount));
};

export const buildVideoIds = (count: number): string[] => {
  const safeCount = Math.max(1, Math.floor(count));
  return Array.from({ length: safeCount }, (_, i) => `P${i + 1}`);
};

export const getDurationSecondsSync = (videoId: string): number => {
  try {
    // eslint-disable-next-line no-eval
    const req: any = eval("require");
    const fs = req("fs");
    const path = req("path");
    const jsonPath = path.join(process.cwd(), "public", "json", `${videoId}.json`);
    if (fs.existsSync(jsonPath)) {
      const raw = fs.readFileSync(jsonPath, "utf8");
      const subs: SubtitleItem[] = JSON.parse(raw);
      if (subs && subs.length > 0) {
        const maxEnd = subs.reduce((m, item) => Math.max(m, item.end || 0), 0);
        if (maxEnd > 0) return maxEnd;
      }
    }
  } catch (e) {
    // ignore
  }
  return 60;
};

/**
 * 获取视频配置列表
 */
export const getVideosList = (): string[] => {
  return VIDEOS_CONFIG;
};

/**
 * 验证视频 ID
 */
export const isValidVideoId = (videoId: string): boolean => {
  return VIDEOS_CONFIG.includes(videoId);
};
