import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polyline, CircleMarker, useMap } from 'react-leaflet';
import { Location } from '../types';
import 'leaflet/dist/leaflet.css';

interface RunningMapProps {
  center: [number, number];
  route: Location[];
  currentLocation: Location | null;
  zoom?: number;
}

function MapUpdater({ center, currentLocation }: { center: [number, number]; currentLocation: Location | null }) {
  const map = useMap();
  
  useEffect(() => {
    if (currentLocation) {
      map.setView([currentLocation.lat, currentLocation.lng], map.getZoom());
    }
  }, [map, currentLocation]);

  return null;
}

export function RunningMap({ center, route, currentLocation, zoom = 16 }: RunningMapProps) {
  const mapRef = useRef<L.Map>(null);

  const routeCoordinates: [number, number][] = route.map(location => [location.lat, location.lng]);

  return (
    <div className="w-full h-full relative">
      <MapContainer
        center={center}
        zoom={zoom}
        className="w-full h-full"
        ref={mapRef}
        zoomControl={false}
        attributionControl={true}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          subdomains="abcd"
          maxZoom={19}
        />
        
        {routeCoordinates.length > 1 && (
          <Polyline
            positions={routeCoordinates}
            color="#3B82F6"
            weight={4}
            opacity={0.8}
            smoothFactor={1}
          />
        )}
        
        {currentLocation && (
          <CircleMarker
            center={[currentLocation.lat, currentLocation.lng]}
            radius={8}
            fillColor="#10B981"
            color="#ffffff"
            weight={3}
            opacity={1}
            fillOpacity={1}
          />
        )}
        
        <MapUpdater center={center} currentLocation={currentLocation} />
      </MapContainer>
    </div>
  );
}