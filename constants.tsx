
import { ScriptSection, ChallengePhase } from './types';

export const SCRIPT_SECTIONS: ScriptSection[] = [
  {
    id: 'act1',
    title: 'Hook + Emotional Reality Check',
    timeRange: '0:00–1:00',
    phase: ChallengePhase.BREAKING_TRIGGERS,
    content: [
      "You want to quit smoking… but every time you try—you fail.",
      "Listen to me. You are not weak. Your brain has been trained for years.",
      "Stress means cigarette. Tea means cigarette. Friends mean cigarette.",
      "Cigarettes are not your friend. They are stealing your life—slowly."
    ],
    actionPlan: ["Give me 30 days. Just 30 days."],
    coachLine: "You won’t be a slave anymore… you’ll be the boss."
  },
  {
    id: 'act2',
    title: 'Break the Triggers',
    timeRange: '1:00–2:00',
    phase: ChallengePhase.BREAKING_TRIGGERS,
    content: [
      "The first 7 days will be hard. Because your body will scream.",
      "But remember this—Craving does NOT mean you’re losing… Craving means your body is healing."
    ],
    actionPlan: [
      "Write your Trigger List (Tea, Stress, Friends)",
      "Replace the Trigger (Chewing gum, 10 deep breaths)",
      "Cut Cigarette Access (No extra cash)",
      "Water Attack (Full glass of water per craving)"
    ],
    coachLine: "Today you fight… because you love your future."
  },
  {
    id: 'act3',
    title: 'Win the Mind Game',
    timeRange: '2:00–3:00',
    phase: ChallengePhase.MIND_GAMES,
    content: [
      "Days 8 to 15… your body gets calmer.",
      "But your mind will whisper… 'One cigarette won’t hurt.'",
      "That’s the trap!"
    ],
    actionPlan: [
      "The Delay Rule (10 Minutes wait)",
      "Craving Journal",
      "Change Your Identity (Say: 'I am an ex-smoker')",
      "Walk Therapy (15 minutes daily)"
    ],
    coachLine: "You’re taking back your self-respect."
  },
  {
    id: 'act4',
    title: 'Build New Habits',
    timeRange: '3:00–4:00',
    phase: ChallengePhase.HABIT_TRANSFORMATION,
    content: [
      "Days 16 to 25… this is your transformation phase.",
      "You’re not just quitting… you’re becoming stronger."
    ],
    actionPlan: [
      "Reward System (Save cigarette money)",
      "Body Upgrade (20 push-ups / light workout)",
      "Social Distance (Avoid smokers)",
      "Food Swap (Fruits, nuts, water)"
    ],
    coachLine: "The day you hit 20 days… you will realize how powerful you truly are."
  },
  {
    id: 'act5',
    title: 'Final Boss + Strong Ending',
    timeRange: '4:00–5:00',
    phase: ChallengePhase.FINAL_BOSS,
    content: [
      "Days 26 to 30… this is the final boss.",
      "Most people relapse due to overconfidence.",
      "One cigarette becomes two. Two becomes ten."
    ],
    actionPlan: [
      "Never say ‘one last cigarette’",
      "Emergency Plan (Water + 10-minute walk)",
      "Accountability Buddy",
      "Visual Reminder (Set phone wallpaper)"
    ],
    coachLine: "After 30 days, look in the mirror and say: 'I did it. I’m strong. I’m free.'"
  }
];
