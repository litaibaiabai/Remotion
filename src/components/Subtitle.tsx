import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { SubtitleItem } from "../types/index";

interface SubtitleProps {
  subtitles: SubtitleItem[];
}

export const Subtitle: React.FC<SubtitleProps> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  const currentSubtitle = subtitles.find((sub) => currentTime >= sub.start && currentTime < sub.end);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 10,
        backgroundColor: "transparent",
        zIndex: 10
      }}
    >
      {currentSubtitle && (
        <div
          style={{
            fontSize: 28,
            color: "white",
            textAlign: "center",
            maxWidth: "85%",
            backgroundColor: "rgba(0, 0, 0, 0.75)",
            padding: "10px 20px",
            borderRadius: 12,
            fontFamily: "Arial, sans-serif",
            fontWeight: "500",
            lineHeight: 1.5,
            letterSpacing: "0.5px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.5)"
          }}
        >
          {currentSubtitle.text}
        </div>
      )}
    </AbsoluteFill>
  );
};
