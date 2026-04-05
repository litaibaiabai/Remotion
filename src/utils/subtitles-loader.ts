import { SubtitleItem } from "../types/index";
import { staticFile } from "remotion";

// 缓存字幕数据，避免重复加载
const subtitlesCache: Record<string, SubtitleItem[]> = {};

/**
 * 加载字幕数据
 * 使用 fetch + staticFile 在渲染时动态加载
 */
export const getSubtitles = async (videoId: string): Promise<SubtitleItem[]> => {
  // 如果已缓存，直接返回
  if (subtitlesCache[videoId]) {
    return subtitlesCache[videoId];
  }

  try {
    // 使用 staticFile 引用公共目录中的文件
    const filePath = staticFile(`json/${videoId}.json`);
    const response = await fetch(filePath);

    if (!response.ok) {
      console.warn(`Failed to load subtitles for ${videoId}: ${response.status}`);
      return [];
    }

    const data: SubtitleItem[] = await response.json();

    // 缓存结果
    subtitlesCache[videoId] = data;

    return data;
  } catch (error) {
    console.error(`Error loading subtitles for ${videoId}:`, error);
    return [];
  }
};

/**
 * 同步获取已缓存的字幕
 * 如果未缓存，返回空数组
 */
export const getSubtitlesCached = (videoId: string): SubtitleItem[] => {
  return subtitlesCache[videoId] || [];
};
