export interface District {
  id: string;
  name: string;
  region: string;
  coordinates: [number, number];
  gains: Gains;
  futureProjects?: string[];
}

export interface Gains {
  transport: string[];
  health: string[];
  education: string[];
  water: string[];
  security: string[];
  sports: string[];
  trade: string[];
  infrastructure?: string[];
  energy?: string[];
  agriculture?: string[];
  oil?: string[];
}

export type SectorType = keyof Gains;

export interface FeedbackForm {
  name: string;
  district: string;
  email?: string;
  comments: string;
  confirmGain: boolean;
}
