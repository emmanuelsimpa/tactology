/**
 * API service layer.
 *
 * Currently uses local mock data. In production, replace BASE_URL with the
 * NestJS backend hosted on Render and remove the mock delay helpers.
 *
 * Architecture decision: keeping fetch logic here (not in stores) means we can
 * swap the data source without touching UI or state code.
 */

import { Publication, Room, Shift } from '../types';
import { PUBLICATIONS, ROOMS, SHIFTS } from '../data/mockData';

// ── Config ─────────────────────────────────────────────────────────────────────
const BASE_URL = 'https://api.tactology.example.com'; // swap when backend is live
const USE_MOCK = true; // set false when connecting real API

/** Simulates network latency for realistic loading states */
const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// ── Schedule API ───────────────────────────────────────────────────────────────

export const fetchShifts = async (date?: string, room?: string): Promise<Shift[]> => {
  if (USE_MOCK) {
    await delay(600);
    let result = SHIFTS;
    if (date) result = result.filter((s) => s.date === date);
    if (room) result = result.filter((s) => s.room === room);
    return result;
  }

  const params = new URLSearchParams();
  if (date) params.set('date', date);
  if (room) params.set('room', room);

  const res = await fetch(`${BASE_URL}/shifts?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch shifts');
  return res.json();
};

export const fetchRooms = async (): Promise<Room[]> => {
  if (USE_MOCK) {
    await delay(300);
    return ROOMS;
  }

  const res = await fetch(`${BASE_URL}/rooms`);
  if (!res.ok) throw new Error('Failed to fetch rooms');
  return res.json();
};

// ── Publications API ───────────────────────────────────────────────────────────

export const fetchPublications = async (query?: string): Promise<Publication[]> => {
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

  const params = query ? `?query=${encodeURIComponent(query)}` : '';
  const res = await fetch(`${BASE_URL}/publications${params}`);
  if (!res.ok) throw new Error('Failed to fetch publications');
  return res.json();
};

// ── Auth API ───────────────────────────────────────────────────────────────────

export const requestOTP = async (phone: string): Promise<{ success: boolean }> => {
  if (USE_MOCK) {
    await delay(1000);
    console.log(`[MOCK] OTP requested for ${phone}`);
    return { success: true };
  }

  const res = await fetch(`${BASE_URL}/auth/otp/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone }),
  });
  if (!res.ok) throw new Error('Failed to request OTP');
  return res.json();
};

export const verifyOTP = async (
  phone: string,
  code: string,
): Promise<{ token: string }> => {
  if (USE_MOCK) {
    await delay(800);
    // Mock accepts any 6-digit code
    if (code.length === 6) return { token: 'mock-jwt-token' };
    throw new Error('Invalid OTP');
  }

  const res = await fetch(`${BASE_URL}/auth/otp/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, code }),
  });
  if (!res.ok) throw new Error('Failed to verify OTP');
  return res.json();
};
