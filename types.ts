
export interface User {
  id: string;
  name: string;
  email: string;
  is_admin: boolean;
  has_free_report: boolean;
  subscription: 'none' | 'basic';
  reports_left_this_month?: number;
}

export enum Framework {
  GRI_SASB = 'GRI + SASB',
  ISSB_CSRD = 'ISSB/CSRD',
}

export interface Answer {
  questionId: string;
  value: number; // e.g. 1-5 scale
}

// Fix: Moved Question interface from constants.tsx to types.ts to centralize type definitions.
export interface Question {
    id: string;
    text: string;
    category: 'E' | 'S' | 'G';
}

export interface Evaluation {
  id: string;
  supplier_name: string;
  framework: Framework;
  is_free: boolean;
  date: string;
  score_total: number;
  score_e: number;
  score_s: number;
  score_g: number;
  answers: Answer[];
  recommendations?: string[];
  attention_points?: string[];
}