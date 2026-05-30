'use client';
import { useEffect, useRef } from 'react';

export default function Map({
  center = [31.2536, 75.7037], // Default LPU
  zoom = 13,
  pickupCoords = null,
  destinationCoords = null,
  driverCoords = null,
  routeCoordinates = null,
  draggable = false,
  onCoordsChange = null,
  followDriver = false  // When true, map pans to driver position instead of fitting all bounds
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  
  // Keep track of Leaflet instances to avoid duplicates
  const markersRef = useRef({
    pickup: null,
    destination: null,
    driver: null
  });
  const routeLineRef = useRef(null);

  useEffect(() => {
    // Ensure this runs only client-side
    if (typeof window === 'undefined' || !mapContainerRef.current) return;

    // Load Leaflet dynamically
    const L = require('leaflet');

    // Create the map instance if it doesn't exist
    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView(center, zoom);

      // Add Zoom control at bottom right for clean UX
      L.control.zoom({ position: 'bottomright' }).addTo(mapRef.current);

      // Set OpenStreetMap Tiles (premium customized look with higher resolution)
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19
      }).addTo(mapRef.current);
    }

    const map = mapRef.current;

    // SVG Icon builders for vector sharpness and zero Next.js static asset issues
    const createCustomIcon = (color, size = 32) => {
      return L.divIcon({
        html: `<div style="display: flex; justify-content: center; align-items: center; width: ${size}px; height: ${size}px;">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${color}" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0px 3px 6px rgba(0,0,0,0.25));">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3" fill="#fff"></circle>
          </svg>
        </div>`,
        className: '',
        iconSize: [size, size],
        iconAnchor: [size / 2, size]
      });
    };

    const createDriverIcon = (size = 40) => {
      return L.divIcon({
        html: `<div style="display: flex; justify-content: center; align-items: center; width: ${size}px; height: ${size}px; position: relative;">
          <!-- Radar Pulse ring -->
          <span style="position: absolute; width: 100%; height: 100%; border-radius: 50%; background-color: rgba(34, 197, 94, 0.4); animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></span>
          <style>
            @keyframes ping {
              75%, 100% {
                transform: scale(2.2);
                opacity: 0;
              }
            }
          </style>
          
          <!-- Car Indicator Container -->
          <div style="position: relative; z-index: 10; background: #22c55e; padding: 7px; border-radius: 50%; border: 2.5px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.2); display: flex; align-items: center; justify-content: center;">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="18.5" cy="17.5" r="2.5"></circle>
              <circle cx="5.5" cy="17.5" r="2.5"></circle>
              <path d="M5.5 17.5h13a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1z"></path>
              <path d="M16 11.5v-4H8v4"></path>
            </svg>
          </div>
        </div>`,
        className: '',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2]
      });
    };

    const activeBounds = [];

    // Handle Pickup Marker
    if (pickupCoords && pickupCoords.lat && pickupCoords.lng) {
      const position = [pickupCoords.lat, pickupCoords.lng];
      activeBounds.push(position);
      
      if (markersRef.current.pickup) {
        markersRef.current.pickup.setLatLng(position);
      } else {
        markersRef.current.pickup = L.marker(position, {
          icon: createCustomIcon('#f0a500'), // CareTaker Primary Yellow
          draggable: draggable
        }).addTo(map);

        if (draggable && onCoordsChange) {
          markersRef.current.pickup.on('dragend', (e) => {
            const { lat, lng } = e.target.getLatLng();
            onCoordsChange('pickup', { lat, lng });
          });
        }
      }
    } else if (markersRef.current.pickup) {
      map.removeLayer(markersRef.current.pickup);
      markersRef.current.pickup = null;
    }

    // Handle Destination Marker
    if (destinationCoords && destinationCoords.lat && destinationCoords.lng) {
      const position = [destinationCoords.lat, destinationCoords.lng];
      activeBounds.push(position);

      if (markersRef.current.destination) {
        markersRef.current.destination.setLatLng(position);
      } else {
        markersRef.current.destination = L.marker(position, {
          icon: createCustomIcon('#3b82f6'), // Transit Blue
          draggable: draggable
        }).addTo(map);

        if (draggable && onCoordsChange) {
          markersRef.current.destination.on('dragend', (e) => {
            const { lat, lng } = e.target.getLatLng();
            onCoordsChange('destination', { lat, lng });
          });
        }
      }
    } else if (markersRef.current.destination) {
      map.removeLayer(markersRef.current.destination);
      markersRef.current.destination = null;
    }

    // Handle Driver Marker
    if (driverCoords && driverCoords.lat && driverCoords.lng) {
      const position = [driverCoords.lat, driverCoords.lng];
      activeBounds.push(position);

      if (markersRef.current.driver) {
        markersRef.current.driver.setLatLng(position);
      } else {
        markersRef.current.driver = L.marker(position, {
          icon: createDriverIcon()
        }).addTo(map);
      }
    } else if (markersRef.current.driver) {
      map.removeLayer(markersRef.current.driver);
      markersRef.current.driver = null;
    }

    // Handle Route Line (OpenRouteService GeoJSON coordinates)
    if (routeCoordinates && routeCoordinates.length > 0) {
      // OpenRouteService coordinates are [lng, lat], Leaflet expects [lat, lng]
      const latLngs = routeCoordinates.map(coord => [coord[1], coord[0]]);
      latLngs.forEach(pt => activeBounds.push(pt));

      if (routeLineRef.current) {
        routeLineRef.current.setLatLngs(latLngs);
      } else {
        routeLineRef.current = L.polyline(latLngs, {
          color: '#f0a500',
          weight: 5,
          opacity: 0.85,
          lineJoin: 'round',
          dashArray: '2, 8' // dotted elegant route style
        }).addTo(map);
      }
    } else if (routeLineRef.current) {
      map.removeLayer(routeLineRef.current);
      routeLineRef.current = null;
    }

    // Adjust map viewport
    if (followDriver && driverCoords && driverCoords.lat && driverCoords.lng) {
      // Smoothly pan to keep driver in view without jarring full re-fit
      map.panTo([driverCoords.lat, driverCoords.lng], { animate: true, duration: 0.8 });
    } else if (activeBounds.length > 1) {
      map.fitBounds(L.latLngBounds(activeBounds), {
        padding: [60, 60],
        maxZoom: 16
      });
    } else if (activeBounds.length === 1) {
      map.setView(activeBounds[0], 15);
    } else {
      map.setView(center, zoom);
    }

  }, [center, zoom, pickupCoords, destinationCoords, driverCoords, routeCoordinates, draggable, onCoordsChange, followDriver]);

  // Clean up Leaflet on unmount
  useEffect(() => {
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[300px] rounded-3xl overflow-hidden shadow-inner border border-gray-100">
      <div ref={mapContainerRef} className="w-full h-full" style={{ zIndex: 1 }} />
    </div>
  );
}
