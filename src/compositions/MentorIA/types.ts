export interface SubtitleCue {
  text: string;
  startFrame: number;
  endFrame: number;
}

export interface PartConfig {
  id: number;
  partNumber: string;
  speaker: string;
  theme: string;
  audioFile?: string;
  introDurationFrames: number;
  mainDurationFrames: number;
  totalDurationFrames: number;
  subtitles: SubtitleCue[];
}

export interface AcademicMeta {
  universitySubject: string;
  professor: string;
  projectTitle: string;
  projectSubtitle: string;
}

