/**
 * Schedule Zustand store.
 *
 * Centralises all state related to the shift schedule:
 * - selected date (drives which shifts are displayed)
 * - selected room (filter)
 * - shifts list + loading / error state
 * - selected shift (for the detail bottom-sheet)
 */
import { create } from 'zustand';
import { format } from 'date-fns';
import { Room, Shift } from '../types';
import { fetchRooms, fetchShifts } from '../services/api';

interface ScheduleState {
  // Data
  shifts: Shift[];
  rooms: Room[];
  selectedShift: Shift | null;

  // Filters
  selectedDate: string;   // YYYY-MM-DD
  selectedRoom: string;   // room name

  // Async state
  isLoadingShifts: boolean;
  isLoadingRooms: boolean;
  error: string | null;

  // Actions
  setSelectedDate: (date: string) => void;
  setSelectedRoom: (room: string) => void;
  setSelectedShift: (shift: Shift | null) => void;
  loadShifts: () => Promise<void>;
  loadRooms: () => Promise<void>;
}

export const useScheduleStore = create<ScheduleState>((set, get) => ({
  // ── Initial state ──────────────────────────────────────────────────────────
  shifts: [],
  rooms: [],
  selectedShift: null,
  selectedDate: format(new Date('2024-01-18'), 'yyyy-MM-dd'), // matches mock data
  selectedRoom: 'Room1',
  isLoadingShifts: false,
  isLoadingRooms: false,
  error: null,

  // ── Actions ────────────────────────────────────────────────────────────────

  setSelectedDate: (date) => {
    set({ selectedDate: date });
    // Re-fetch shifts for the new date
    get().loadShifts();
  },

  setSelectedRoom: (room) => {
    set({ selectedRoom: room });
    get().loadShifts();
  },

  setSelectedShift: (shift) => set({ selectedShift: shift }),

  loadShifts: async () => {
    const { selectedDate, selectedRoom } = get();
    set({ isLoadingShifts: true, error: null });
    try {
      const shifts = await fetchShifts(selectedDate, selectedRoom);
      set({ shifts, isLoadingShifts: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      set({ error: message, isLoadingShifts: false });
    }
  },

  loadRooms: async () => {
    set({ isLoadingRooms: true, error: null });
    try {
      const rooms = await fetchRooms();
      set({ rooms, isLoadingRooms: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      set({ error: message, isLoadingRooms: false });
    }
  },
}));
