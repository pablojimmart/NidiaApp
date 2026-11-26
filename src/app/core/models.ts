export type Area = 'Motora' | 'Cognitiva' | 'Comunicación' | 'Social' | 'Sensorial';
export type Result = 'Lo consigue' | 'En proceso' | 'Necesita apoyo' | 'No observado';
export type Page = 'home' | 'children' | 'activities' | 'progress' | 'insights' | 'messages';

export interface Child {
  id: number;
  name: string;
  age: string;
  group: string;
  initials: string;
  color: string;
}

export interface Activity {
  id: number;
  title: string;
  age: string;
  area: Area;
  duration: string;
  goal: string;
  steps: string[];
}

export interface RecordItem {
  id: number;
  childId: number;
  activityId: number;
  date: string;
  result: Result;
  note: string;
}

export interface Message {
  id: number;
  from: string;
  to: string;
  initials: string;
  date: string;
  text: string;
}
