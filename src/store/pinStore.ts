import { create } from "zustand";
import type { Pin, PinStore } from "../types";

const STORAGE_KEY = "map-pin-board-pins";

export const usePinStore = create<PinStore>((set, get) => ({
  pins: [],

  addPin: (pinData) => {
    const newPin: Pin = {
      ...pinData,
      id: `pin-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
    };

    set((state) => ({
      pins: [...state.pins, newPin],
    }));

    // Save to localStorage
    get().savePins();
  },

  removePin: (id) => {
    set((state) => ({
      pins: state.pins.filter((pin) => pin.id !== id),
    }));

    // Save to localStorage
    get().savePins();
  },

  updatePin: (id, updates) => {
    set((state) => ({
      pins: state.pins.map((pin) =>
        pin.id === id ? { ...pin, ...updates } : pin
      ),
    }));

    // Save to localStorage
    get().savePins();
  },

  clearPins: () => {
    set({ pins: [] });
    localStorage.removeItem(STORAGE_KEY);
  },

  loadPins: () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const pins = JSON.parse(stored);
        set({ pins });
      }
    } catch (error) {
      console.error("Failed to load pins from localStorage:", error);
    }
  },

  savePins: () => {
    try {
      const { pins } = get();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pins));
    } catch (error) {
      console.error("Failed to save pins to localStorage:", error);
    }
  },
}));
