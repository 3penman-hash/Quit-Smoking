
export enum ChallengePhase {
  BREAKING_TRIGGERS = 'Days 1–7: Break the Triggers',
  MIND_GAMES = 'Days 8–15: Win the Mind Game',
  HABIT_TRANSFORMATION = 'Days 16–25: Build New Habits',
  FINAL_BOSS = 'Days 26–30: Final Boss',
}

export interface DayProgress {
  day: number;
  completed: boolean;
  notes?: string;
}

export interface ScriptSection {
  id: string;
  title: string;
  timeRange: string;
  content: string[];
  actionPlan: string[];
  coachLine: string;
  phase: ChallengePhase;
}

export interface VideoGenerationState {
  status: 'idle' | 'checking_key' | 'generating' | 'completed' | 'error';
  progress?: string;
  videoUrl?: string;
  error?: string;
}
