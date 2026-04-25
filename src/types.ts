export type Axis = 'D' | 'I' | 'V' | 'S';

export type DominanceCode = 'D' | 'R';
export type IntensityCode = 'I' | 'M';
export type VisualCode = 'V' | 'T';
export type SensationCode = 'S' | 'A';
export type TypeCode = `${DominanceCode}${IntensityCode}${VisualCode}${SensationCode}`;

export interface Question {
  axis: Axis;
  text: string;
  reverse: boolean;
}

export interface TypeResult {
  name: string;
  desc: string;
  plus: string[];
  minus: string[];
  bestName: string;
  bestCode: TypeCode;
  why: string;
}

export interface Scores {
  D: number;
  I: number;
  V: number;
  S: number;
}

export type AppStep = 'start' | 'quiz' | 'result';
