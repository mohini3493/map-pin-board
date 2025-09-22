import React from "react";
import { Trash2, MapPin } from "lucide-react";
import { usePins } from "../hooks/usePins";
import type { Pin } from "../types";

interface PinItemProps {
  pin: Pin;
  onDelete: (id: string) => void;
  index: number;
  onMouseEnter: (pinId: string) => void;
  onMouseLeave: (pinId: string) => void;
}

const PinItem: React.FC<PinItemProps> = ({
  pin,
  onDelete,
  index,
  onMouseEnter,
  onMouseLeave,
}) => {
  return (
    <div
      className="pin-item-container"
      onMouseEnter={() => {
        console.log(`PinItem: Mouse enter for pin ${index + 1}, id:`, pin.id);
        onMouseEnter(pin.id);
      }}
      onMouseLeave={() => {
        console.log(`PinItem: Mouse leave for pin ${index + 1}, id:`, pin.id);
        onMouseLeave(pin.id);
      }}
      style={{
        backgroundColor: "#f9fafb",
        borderRadius: "6px",
        boxShadow:
          "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
        border: "1px solid #e5e7eb",
        padding: "8px",
        marginBottom: "8px",
        transition: "all 0.2s ease-in-out",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "8px",
            flex: 1,
            minWidth: 0,
          }}
        >
          <div style={{ flexShrink: 0, marginTop: "2px" }}>
            <MapPin
              style={{ width: "12px", height: "12px", color: "#3b82f6" }}
            />
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "4px",
              }}
            >
              <h3
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#1f2937",
                  margin: 0,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Pin #{index + 1}
              </h3>
            </div>

            <div
              style={{ display: "flex", flexDirection: "column", gap: "4px" }}
            >
              <p
                style={{
                  fontSize: "12px",
                  color: "#4b5563",
                  fontFamily: "monospace",
                  margin: 0,
                }}
              >
                {pin.latitude.toFixed(4)}, {pin.longitude.toFixed(4)}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => onDelete(pin.id)}
          className="delete-button"
          style={{
            backgroundColor: "#ef4444",
            color: "white",
            borderRadius: "50%",
            padding: "4px",
            transition: "all 0.2s",
            opacity: 1, // Always visible
            marginLeft: "4px",
            flexShrink: 0,
            border: "none",
            cursor: "pointer",
          }}
          onMouseEnter={(e) =>
            ((e.target as HTMLElement).style.backgroundColor = "#dc2626")
          }
          onMouseLeave={(e) =>
            ((e.target as HTMLElement).style.backgroundColor = "#ef4444")
          }
          title="Delete pin"
        >
          <Trash2 style={{ width: "12px", height: "12px" }} />
        </button>
      </div>
    </div>
  );
};

interface PinListProps {
  className?: string;
  onPinHover?: (pinId: string | null) => void;
}

const PinList: React.FC<PinListProps> = ({ className = "", onPinHover }) => {
  const { pins, removePin } = usePins();

  const handleDelete = (id: string) => {
    removePin(id);
  };

  const handlePinMouseEnter = (pinId: string) => {
    onPinHover?.(pinId);
  };

  const handlePinMouseLeave = () => {
    onPinHover?.(null);
  };

  const handleClearAll = () => {
    if (
      pins.length > 0 &&
      window.confirm("Are you sure you want to delete all pins?")
    ) {
      pins.forEach((pin) => removePin(pin.id));
    }
  };

  // Sort pins by timestamp (newest first)
  const sortedPins = [...pins].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div
      style={{
        backgroundColor: "#f9fafb",
        borderRadius: "8px",
        boxShadow:
          "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        border: "1px solid #e5e7eb",
        overflow: "hidden",
      }}
      className={className}
    >
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          maxHeight: "calc(700px - 2rem)", // Match the map height constraint
          minHeight: "300px", // Ensure minimum height
        }}
      >
        {/* Header */}
        <div
          style={{
            flexShrink: 0,
            padding: "12px",
            backgroundColor: "rgba(249, 250, 251, 0.9)",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >
            <h2
              style={{
                fontSize: "14px",
                fontWeight: "600", // Increased weight for better readability with Inter font
                color: "#1f2937",
                display: "flex",
                alignItems: "center",
                fontFamily: "'Inter', sans-serif", // Explicit font family
              }}
            >
              <MapPin
                style={{
                  width: "12px",
                  height: "12px",
                  marginRight: "8px",
                  color: "#3b82f6",
                }}
              />
              Pins ({pins.length})
              {pins.length > 4 && (
                <span
                  style={{
                    fontSize: "10px",
                    color: "#6b7280",
                    marginLeft: "8px",
                    padding: "2px 6px",
                    backgroundColor: "#e5e7eb",
                    borderRadius: "10px",
                    fontWeight: "400",
                  }}
                >
                  Scroll for more
                </span>
              )}
            </h2>
            {pins.length > 0 && (
              <button
                onClick={handleClearAll}
                style={{
                  fontSize: "12px",
                  color: "#dc2626",
                  fontWeight: "500",
                  padding: "4px 8px",
                  borderRadius: "4px",
                  border: "1px solid #fecaca",
                  backgroundColor: "transparent",
                  transition: "all 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "#991b1b";
                  (e.target as HTMLElement).style.borderColor = "#f87171";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "#dc2626";
                  (e.target as HTMLElement).style.borderColor = "#fecaca";
                }}
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Pin List */}
        <div
          style={{
            flex: 1,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {pins.length === 0 ? (
            <div
              style={{
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "24px",
              }}
            >
              <div style={{ textAlign: "center" }}>
                <MapPin
                  style={{
                    width: "32px",
                    height: "32px",
                    color: "#d1d5db",
                    margin: "0 auto 16px",
                  }}
                />
                <h3
                  style={{
                    fontSize: "14px",
                    fontWeight: "500",
                    color: "#9ca3af",
                    marginBottom: "8px",
                  }}
                >
                  No pins yet
                </h3>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#6b7280",
                    maxWidth: "200px",
                  }}
                >
                  Click anywhere on the map to drop your first pin
                </p>
              </div>
            </div>
          ) : (
            <div
              className="pin-list-container"
              style={{
                flex: 1,
                overflowY: "auto",
                overflowX: "hidden",
                padding: "12px",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                maxHeight: "calc(700px - 120px)", // Account for header height
              }}
            >
              {sortedPins.map((pin, index) => (
                <div
                  key={pin.id}
                  style={{
                    animation: `slideInRight 0.3s ease-out ${
                      index * 0.05
                    }s both`,
                  }}
                >
                  <PinItem
                    pin={pin}
                    onDelete={handleDelete}
                    index={index}
                    onMouseEnter={handlePinMouseEnter}
                    onMouseLeave={handlePinMouseLeave}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PinList;
