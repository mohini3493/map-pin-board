import MapComponent from "./components/MapComponent";
import PinList from "./components/PinList";
import "./App.css";

function App() {
  return (
    <div className="h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 px-4 py-3 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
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
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Map Pinboard</h1>
              <p className="text-sm text-gray-600">
                Click on the map to drop pins
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4 text-sm text-gray-500">
            <span>Powered by OpenStreetMap</span>
            <span>•</span>
            <span>React + TypeScript</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Pin List */}
        <div className="w-80 lg:w-96 flex-shrink-0 bg-white">
          <PinList className="h-full" />
        </div>

        {/* Map Area */}
        <div className="flex-1 relative">
          <MapComponent className="h-full" />

          {/* Mobile Toggle Button (if needed for smaller screens) */}
          <div className="md:hidden absolute top-4 left-4 z-[1000]">
            <button className="bg-white shadow-lg rounded-lg p-2 border border-gray-200">
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 px-4 py-2 flex-shrink-0">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-4">
            <span>© 2025 Map Pinboard</span>
            <span>Built with React, TypeScript & Leaflet</span>
          </div>
          <div className="hidden sm:flex items-center space-x-2">
            <span>Geocoding by Nominatim</span>
            <span>•</span>
            <span>Map data © OpenStreetMap contributors</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
