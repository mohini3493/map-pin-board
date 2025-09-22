export interface Pin {
  id: string;
  latitude: number;
  longitude: number;
  address?: string;
  timestamp: number;
  isLoading?: boolean;
}

export interface LatLng {
  lat: number;
  lng: number;
}

export interface GeocodeResult {
  display_name: string;
  address: {
    house_number?: string;
    road?: string;
    suburb?: string;
    city?: string;
    state?: string;
    postcode?: string;
    country?: string;
  };
}

export interface MapClickEvent {
  latlng: LatLng;
}

export interface PinStore {
  pins: Pin[];
  addPin: (pin: Omit<Pin, "id" | "timestamp">) => void;
  removePin: (id: string) => void;
  updatePin: (id: string, updates: Partial<Pin>) => void;
  clearPins: () => void;
  loadPins: () => void;
  savePins: () => void;
}
