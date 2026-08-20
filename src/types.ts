export type PunctuationType = 'тире' | 'двоеточие' | 'запятая';

export interface SentenceItem {
  num: number;
  text: string;
  ruleHint?: string;
  hasTargetPunctuation?: boolean;
}

export interface InfinityStone {
  name: string;
  color: string;
  glowClass: string;
  textColor: string;
  iconSymbol: string;
}

export interface QuestStage {
  id: number;
  hero_title: string;
  location: string;
  villain_name: string;
  villain_title: string;
  villain_theme: 'emerald' | 'crimson' | 'purple' | 'amber' | 'cyan';
  villain_avatar_id: 'loki' | 'ultron' | 'hela' | 'thanos' | 'cull_obsidian';
  infinity_stone: InfinityStone;
  threat_level: number; // e.g. 20%, 40%, 60%, 80%, 100%
  narrative: string;
  ege_text: SentenceItem[];
  question: string;
  punctuation_type: PunctuationType;
  options: string[];
  correct_option_index: number;
  rule_explanation: string;
  rule_details: {
    rule_name: string;
    matching_sentences: number[];
    other_sentences_explanation: string;
  };
  success_action: string;
  fail_action: string;
}

export interface GameStats {
  correctAnswers: number;
  wrongAnswers: number;
  damageTaken: number;
  stonesCollected: string[];
  startTime: number;
  endTime?: number;
}
