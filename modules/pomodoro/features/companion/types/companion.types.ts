export type PomodoroStatusState =
  "stopped" | "running" | "paused" | "completed";
export type PomodoroMode = "work" | "short_break" | "long_break";
export type PomodoroAction = "start" | "pause" | "reset";

export interface PomodoroStatus {
  status: PomodoroStatusState;
  mode: PomodoroMode;
  formatted_time: string;
  time_left: number;
  current_cycle: number;
  target_cycles: number;
  focus_score: number;
  emotion?: string;
}

export interface SystemStatus {
  pomodoro: PomodoroStatus;
  ai: {
    detected_emotion: string;
    retrieval_ready?: boolean;
    voice_gender?: string;
    voice_model?: string;
  };
}
