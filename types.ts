
export interface Participant {
  id: string;
  name: string;
}

export interface Group {
  id: string;
  name: string;
  members: Participant[];
}

export enum DrawMode {
  REPLACE = 'replace',
  NO_REPLACE = 'no-replace'
}

export type AppView = 'input' | 'draw' | 'group';
