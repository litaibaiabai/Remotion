export interface SubtitleItem {
  start: number;
  end: number;
  text: string;
}

export interface VideoConfig {
  videoId: string; // S1, S2, S3, etc.
  title?: string;
}

export interface ReiditionProps {
  videoId: string;
}
