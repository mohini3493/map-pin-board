import React, { useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  useMapEvents,
} from "react-leaflet";
import { Icon } from "leaflet";
import { usePins } from "../hooks/usePins";
import type { Pin, MapClickEvent } from "../types";

// Fix for default markers in react-leaflet
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Custom black pin icon
const DefaultIcon = new Icon({
  iconUrl:
    "data:image/svg+xml;base64," +
    btoa(`
    <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.5 0C5.6 0 0 5.6 0 12.5c0 10.9 12.5 28.5 12.5 28.5S25 23.4 25 12.5C25 5.6 19.4 0 12.5 0z" fill="#000000"/>
      <circle cx="12.5" cy="12.5" r="4" fill="#ffffff"/>
    </svg>
  `),
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: markerShadow,
  shadowSize: [41, 41],
});

// Custom component to handle map clicks
const MapClickHandler: React.FC<{ onMapClick: (e: MapClickEvent) => void }> = ({
  onMapClick,
}) => {
  useMapEvents({
    click: (e) => {
      onMapClick({ latlng: { lat: e.latlng.lat, lng: e.latlng.lng } });
    },
  });
  return null;
};

// Draggable marker component
const DraggableMarker: React.FC<{
  pin: Pin;
  sortedPins: Pin[];
  isHovered: boolean;
  onDragEnd: (id: string, latlng: { lat: number; lng: number }) => void;
  onDelete: (id: string) => void;
}> = ({ pin, sortedPins, isHovered, onDragEnd, onDelete }) => {
  const markerRef = useRef<any>(null);

  console.log(
    `DraggableMarker for pin ${
      sortedPins.findIndex((p) => p.id === pin.id) + 1
    }: isHovered =`,
    isHovered
  );

  const eventHandlers = {
    dragend() {
      const marker = markerRef.current;
      if (marker != null) {
        const latlng = marker.getLatLng();
        onDragEnd(pin.id, { lat: latlng.lat, lng: latlng.lng });
      }
    },
  };

  return (
    <Marker
      ref={markerRef}
      position={[pin.latitude, pin.longitude]}
      draggable={true}
      eventHandlers={eventHandlers}
      icon={DefaultIcon}
    >
      <Tooltip
        key={`tooltip-${pin.id}-${isHovered ? "hovered" : "not-hovered"}`}
        direction="top"
        offset={[0, -20]}
        opacity={0.9}
        permanent={isHovered}
        sticky={!isHovered}
      >
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "12px",
            lineHeight: "1.4",
            color: "#ffffff",
          }}
        >
          <div
            style={{
              fontWeight: "600",
              marginBottom: "2px",
              color: "#ffffff",
            }}
          >
            Pin #{sortedPins.findIndex((p: Pin) => p.id === pin.id) + 1}
          </div>
          <div
            style={{
              fontFamily: "monospace",
              color: "#e5e7eb",
              fontSize: "11px",
            }}
          >
            {pin.latitude.toFixed(4)}, {pin.longitude.toFixed(4)}
          </div>
        </div>
      </Tooltip>

      <Popup
        maxWidth={300}
        minWidth={220}
        closeButton={true}
        autoClose={false}
        keepInView={true}
        autoPan={true}
        className="custom-popup"
      >
        <div
          style={{
            padding: "12px",
            backgroundColor: "white",
            borderRadius: "8px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <h3
              style={{
                fontWeight: "600",
                color: "#1f2937",
                fontSize: "16px",
                margin: 0,
              }}
            >
              Pin #{sortedPins.findIndex((p: Pin) => p.id === pin.id) + 1}
            </h3>
            <button
              onClick={() => onDelete(pin.id)}
              style={{
                color: "#ef4444",
                fontSize: "14px",
                fontWeight: "500",
                marginLeft: "8px",
                padding: "4px 8px",
                border: "none",
                background: "transparent",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>

          <div style={{ fontSize: "14px", color: "#6b7280" }}>
            <div>
              <span style={{ fontWeight: "500", color: "#374151" }}>
                Coordinates:
              </span>
              <div
                style={{
                  color: "#6b7280",
                  marginTop: "4px",
                  fontFamily: "monospace",
                }}
              >
                {pin.latitude.toFixed(4)}, {pin.longitude.toFixed(4)}
              </div>
            </div>
          </div>
        </div>
      </Popup>
    </Marker>
  );
};

interface MapComponentProps {
  className?: string;
  hoveredPinId?: string | null;
}

const MapComponent: React.FC<MapComponentProps> = ({
  className = "",
  hoveredPinId,
}) => {
  const { pins, addPin, removePin, updatePin } = usePins();

  // Sort pins the same way as PinList to maintain consistent numbering
  const sortedPins = [...pins].sort((a, b) => b.timestamp - a.timestamp);

  console.log("MapComponent: hoveredPinId is:", hoveredPinId);

  const handleMapClick = async (e: MapClickEvent) => {
    await addPin(e.latlng);
  };

  const handleMarkerDragEnd = async (
    id: string,
    latlng: { lat: number; lng: number }
  ) => {
    // Update pin position without geocoding
    updatePin(id, {
      latitude: latlng.lat,
      longitude: latlng.lng,
    });
  };

  const handleDeletePin = (id: string) => {
    removePin(id);
  };

  // Default center (Melbourne, Australia as shown in the reference image)
  const defaultCenter: [number, number] = [-37.8136, 144.9631];
  const defaultZoom = 13;

  return (
    <div
      className={`w-full h-full ${className}`}
      style={{ position: "relative", overflow: "hidden" }}
    >
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        className="w-full h-full"
        zoomControl={true}
        scrollWheelZoom={true}
        doubleClickZoom={true}
        touchZoom={true}
        dragging={true}
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
          errorTileUrl="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAALEgAACxIB0t1+/AAAADh0RVh0U29mdHdhcmUAbWF0cGxvdGxpYiB2ZXJzaW9uMy4xLjEsIGh0dHA6Ly9tYXRwbG90bGliLm9yZy8QZhcZAAAACXBIWXMAAAsTAAALEwEAmpwYAAAKPElEQVR4nO3bMW4jORiF4Q9Idl5A3g/0u1/8fsdw=="
          tileSize={256}
          crossOrigin=""
        />

        <MapClickHandler onMapClick={handleMapClick} />

        {sortedPins.map((pin) => (
          <DraggableMarker
            key={pin.id}
            pin={pin}
            sortedPins={sortedPins}
            isHovered={hoveredPinId === pin.id}
            onDragEnd={handleMarkerDragEnd}
            onDelete={handleDeletePin}
          />
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
