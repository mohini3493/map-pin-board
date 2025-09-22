import { useEffect } from "react";
import { usePinStore } from "../store/pinStore";
import type { LatLng } from "../types";

export const usePins = () => {
  const { pins, addPin, removePin, updatePin, loadPins } = usePinStore();

  // Load pins from localStorage on mount
  useEffect(() => {
    loadPins();
  }, [loadPins]);

  const handleAddPin = async (latlng: LatLng) => {
    // Add pin immediately without geocoding
    const newPin = {
      latitude: latlng.lat,
      longitude: latlng.lng,
    };

    addPin(newPin);
  };

  const handleRemovePin = (id: string) => {
    removePin(id);
  };

  const handleUpdatePin = (id: string, updates: any) => {
    updatePin(id, updates);
  };

  return {
    pins,
    addPin: handleAddPin,
    removePin: handleRemovePin,
    updatePin: handleUpdatePin,
  };
};
