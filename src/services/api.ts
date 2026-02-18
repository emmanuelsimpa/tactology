/**
 * API service layer.
 *
 * Currently uses local mock data. In production, replace BASE_URL with the
 * NestJS backend hosted on Render and remove the mock delay helpers.
 *
 * Architecture decision: keeping fetch logic here (not in stores) means we can
 * swap the data source without touching UI or state code.
 */

import { PUBLICATIONS, ROOMS, SHIFTS } from "../data/mockData";
import { Publication, Room, Shift } from "../types";

// ── Config ─────────────────────────────────────────────────────────────────────
const BASE_URL = "https://api.tactology.example.com"; // swap when backend is live
const USE_MOCK = true; // set false when connecting real API

/** Simulates network latency for realistic loading states */
const delay = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

// ── Schedule API ───────────────────────────────────────────────────────────────

export const fetchShifts = async (
  date?: string,
  room?: string,
): Promise<Shift[]> => {
  if (USE_MOCK) {
    await delay(600);
    let result = SHIFTS;
    if (date) result = result.filter((s) => s.date === date);
    if (room) result = result.filter((s) => s.room === room);
    return result;
  }

  const params = new URLSearchParams();
  if (date) params.set("date", date);
  if (room) params.set("room", room);

  const res = await fetch(`${BASE_URL}/shifts?${params.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch shifts");
  return res.json();
};

export const fetchRooms = async (): Promise<Room[]> => {
  if (USE_MOCK) {
    await delay(300);
    return ROOMS;
  }

  const res = await fetch(`${BASE_URL}/rooms`);
  if (!res.ok) throw new Error("Failed to fetch rooms");
  return res.json();
};

// ── Publications API ───────────────────────────────────────────────────────────

export const fetchPublications = async (
  query?: string,
): Promise<Publication[]> => {
  if (USE_MOCK) {
    await delay(700);
    if (!query) return PUBLICATIONS;
    const q = query.toLowerCase();
    return PUBLICATIONS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.label.toLowerCase().includes(q)),
    );
  }

  const params = query ? `?query=${encodeURIComponent(query)}` : "";
  const res = await fetch(`${BASE_URL}/publications${params}`);
  if (!res.ok) throw new Error("Failed to fetch publications");
  return res.json();
};
