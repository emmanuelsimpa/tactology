/**
 * Shared TypeScript types used across the app.
 */

// ─── Schedule / Shifts ────────────────────────────────────────────────────────

export type ShiftColor = 'blue' | 'orange' | 'green' | 'red';

export interface TeamMember {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface ShiftNote {
  id: string;
  author: TeamMember;
  text: string;
  createdAt: string; // ISO date string
}

export interface Shift {
  id: string;
  name: string;
  startTime: string;   // e.g. "08:00"
  endTime: string;     // e.g. "20:00"
  date: string;        // ISO date string YYYY-MM-DD
  room: string;
  color: ShiftColor;
  team: TeamMember[];
  teamShifts: TeamShift[];
  description: string;
  service: string;     // e.g. "Morning 8:00-12:00"
  status: 'Available' | 'Busy' | 'Off';
  notes: ShiftNote[];
}

export interface TeamShift {
  id: string;
  members: TeamMember[];
  startTime: string;
  endTime: string;
  color: ShiftColor;
}

export interface Room {
  id: string;
  name: string;
}

// ─── Publications ─────────────────────────────────────────────────────────────

export interface Author {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface PublicationTag {
  id: string;
  label: string;
  color: 'blue' | 'pink' | 'green' | 'orange';
}

export interface Publication {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: PublicationTag[];
  author: Author;
  publishedAt: string; // ISO date string
  readTimeMinutes: number;
}
