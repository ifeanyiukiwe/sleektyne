"use client";

import "leaflet/dist/leaflet.css";
import {
  MapContainer,
  TileLayer,
  Circle,
  CircleMarker,
  Popup,
} from "react-leaflet";

// Cramlington town centre: a general area, not a real address
const CENTRE: [number, number] = [55.0805, -1.5925];

export default function FooterMap() {
  return (
    <div
      role="region"
      aria-label="Map showing Sleektyne's service area around Cramlington"
      className="isolate h-72 overflow-hidden rounded-2xl"
    >
      <MapContainer
        center={CENTRE}
        zoom={10}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {/* Shaded circle showing roughly where we cover */}
        <Circle
          center={CENTRE}
          radius={25000}
          pathOptions={{ color: "#1e6fd9", fillOpacity: 0.08 }}
        />
        {/* The pin */}
        <CircleMarker
          center={CENTRE}
          radius={9}
          pathOptions={{
            color: "#0b2545",
            fillColor: "#fbbf24",
            fillOpacity: 1,
          }}
        >
          <Popup>Sleektyne Home Services (sample location)</Popup>
        </CircleMarker>
      </MapContainer>
    </div>
  );
}
