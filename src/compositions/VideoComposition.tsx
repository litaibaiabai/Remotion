import React, { useState, useEffect } from "react";
import { AbsoluteFill, Audio, Sequence, useVideoConfig, delayRender, continueRender, staticFile } from "remotion";
import { SlideImage } from "../components/SlideImage";
import { Subtitle } from "../components/Subtitle";
import { SubtitleItem } from "../types/index";
import { getSubtitles } from "../utils/subtitles-loader";

interface VideoCompositionProps {
  videoId: string;
  slideCount?: number;
  totalDuration?: number; // seconds
  startSlide?: number;
}

export const VideoComposition: React.FC<VideoCompositionProps> = ({
  videoId,
  slideCount = 1,
  totalDuration = 60,
  startSlide = 1
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const duration = durationInFrames / fps;
  const [subtitles, setSubtitles] = useState<SubtitleItem[]>([]);
  const [handle] = useState(() => delayRender());

  useEffect(() => {
    const loadSubtitles = async () => {
      try {
        const data = await getSubtitles(videoId);
        setSubtitles(data);
      } catch (error) {
        console.warn(`Failed to load subtitles for ${videoId}:`, error);
      } finally {
        continueRender(handle);
      }
    };

    loadSubtitles();
  }, [videoId, handle]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* 幻灯片背景 */}
      <SlideImage slideCount={slideCount} totalDuration={totalDuration} startSlide={startSlide} />

      {/* 音频轨道 */}
      <Audio src={staticFile(`wav/${videoId}.wav`)} />

      {/* 字幕 */}
      {subtitles.length > 0 && (
        <Sequence from={0} durationInFrames={durationInFrames}>
          <Subtitle subtitles={subtitles} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
