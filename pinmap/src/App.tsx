import { useState } from "react";
import MapComponent from "./components/MapComponent";
import PinList from "./components/PinList";
import "./App.css";

function App() {
  const [hoveredPinId, setHoveredPinId] = useState<string | null>(null);

  const handlePinHover = (pinId: string | null) => {
    console.log("App: Setting hoveredPinId to:", pinId);
    setHoveredPinId(pinId);
  };

  return (
    <div style={{ backgroundColor: "#f3f4f6", padding: "16px" }}>
      {/* Map Container with 700px height */}
      <div
        style={{
          position: "relative",
          width: "100%",
          borderRadius: "8px",
          boxShadow:
            "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
          border: "1px solid #d1d5db",
          height: "700px",
          overflow: "hidden",
        }}
      >
        <MapComponent className="w-full h-full" hoveredPinId={hoveredPinId} />

        {/* Floating Pin List */}
        <div
          style={{
            position: "absolute",
            top: "16px",
            left: "16px",
            zIndex: 1000,
            width: "320px",
            maxHeight: "calc(700px - 2rem)",
          }}
        >
          <PinList className="h-auto max-h-full" onPinHover={handlePinHover} />
        </div>

        {/* App Title - Top Right */}
        <div
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: "#f9fafb",
              borderRadius: "8px",
              padding: "8px 16px",
              boxShadow:
                "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
              border: "1px solid #e5e7eb",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  backgroundColor: "#3b82f6",
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  style={{ color: "#1f2937" }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  width={16}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 616 0z"
                  />
                </svg>
              </div>
              <h1
                style={{
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#1f2937",
                  margin: 0,
                }}
              >
                Map Pinboard
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
