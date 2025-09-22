import type { GeocodeResult } from "../types";

const NOMINATIM_BASE_URL = "https://nominatim.openstreetmap.org/reverse";

export const reverseGeocode = async (
  lat: number,
  lng: number
): Promise<string> => {
  try {
    const response = await fetch(
      `${NOMINATIM_BASE_URL}?format=json&lat=${lat}&lon=${lng}&addressdetails=1&zoom=18`
    );

    if (!response.ok) {
      throw new Error("Geocoding request failed");
    }

    const data: GeocodeResult = await response.json();

    // Format the address in a readable way
    const { address } = data;
    const parts = [];

    if (address.house_number && address.road) {
      parts.push(`${address.house_number} ${address.road}`);
    } else if (address.road) {
      parts.push(address.road);
    }

    if (address.suburb) {
      parts.push(address.suburb);
    }

    if (address.city) {
      parts.push(address.city);
    }

    if (address.state) {
      parts.push(address.state);
    }

    if (address.postcode) {
      parts.push(address.postcode);
    }

    return parts.length > 0 ? parts.join(", ") : data.display_name;
  } catch (error) {
    console.error("Reverse geocoding failed:", error);
    return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  }
};

export const formatCoordinates = (lat: number, lng: number): string => {
  return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
};

export const formatTimestamp = (timestamp: number): string => {
  return new Date(timestamp).toLocaleString();
};
