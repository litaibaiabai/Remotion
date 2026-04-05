import React, { useEffect, useState } from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig, Sequence } from "remotion";

interface SlideImageProps {
  slideCount: number;
  totalDuration: number; // 秒
  startSlide?: number;
}

export const SlideImage: React.FC<SlideImageProps> = ({ slideCount, totalDuration, startSlide = 1 }) => {
  const [detectedCount, setDetectedCount] = useState<number>(slideCount);
  useEffect(() => {
    setDetectedCount(Math.max(1, slideCount));
  }, [slideCount]);
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const effectiveCount = Math.max(1, detectedCount);
  // apply startSlide offset so different compositions can start at different slides
  const startIndex = Math.min(Math.max(1, Math.floor(startSlide)), effectiveCount);

  // compute current slide index based on current frame
  const currentIndex = ((startIndex - 1) % effectiveCount) + 1;
  const slideName = currentIndex < 10 ? `p0${currentIndex}` : `p${currentIndex}`;
  const imagePath = `${staticFile(`slide/${slideName}.webp`)}?v=${currentIndex}`;

  console.log(imagePath, "imagePath");
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Img
        key={slideName}
        src={imagePath}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: 1
        }}
      />

      {/* <div
        style={{
          position: "absolute",
          bottom: 10,
          right: 10,
          background: "rgba(0,0,0,0.5)",
          color: "white",
          padding: "5px 10px",
          fontSize: 12,
          zIndex: 100
        }}
      >
        {`Slide ${currentIndex}/${effectiveCount}`}
      </div> */}
    </AbsoluteFill>
  );
};
