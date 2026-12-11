"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle } from "lucide-react";
import type { Map as LeafletMap } from "leaflet";

interface DistributionArea {
  id: string;
  name: string;
  coordinates: string | null;
  description: string | null;
  active: boolean;
}

interface DistributionMapProps {
  areas: DistributionArea[];
}

export function DistributionMap({ areas }: DistributionMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [leafletLoaded, setLeafletLoaded] = useState(false);

  useEffect(() => {
    const loadLeaflet = async () => {
      try {
        await import("leaflet");
        await import("leaflet/dist/leaflet.css");
        setLeafletLoaded(true);
      } catch {
        setError("Failed to load map library");
        setIsLoading(false);
      }
    };
    loadLeaflet();
  }, []);

  useEffect(() => {
    if (!leafletLoaded || !mapRef.current || mapInstanceRef.current) return;

    const initMap = async () => {
      try {
        const L = await import("leaflet");

        const map = L.map(mapRef.current!, {
          center: [51.505, -0.09],
          zoom: 6,
          zoomControl: true,
          scrollWheelZoom: false,
          preferCanvas: true,
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 18,
        }).addTo(map);

        const defaultIcon = L.icon({
          iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
          iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
          shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          shadowSize: [41, 41],
        });

        const activeAreas = areas.filter((a) => a.active && a.coordinates);
        const bounds: [number, number][] = [];

        activeAreas.forEach((area) => {
          try {
            const coords = area.coordinates?.split(",").map((c) => parseFloat(c.trim()));
            if (coords && coords.length === 2 && !isNaN(coords[0]) && !isNaN(coords[1])) {
              const [lat, lng] = coords;
              bounds.push([lat, lng]);
              L.marker([lat, lng], { icon: defaultIcon })
                .addTo(map)
                .bindPopup(
                  `<div class="p-2 min-w-[200px]">
                    <h3 class="font-semibold text-text-primary">${area.name}</h3>
                    ${area.description ? `<p class="text-body-sm text-text-secondary mt-1">${area.description}</p>` : ""}
                  </div>`
                );
            }
          } catch {
            console.warn(`Invalid coordinates for area: ${area.name}`);
          }
        });

        if (bounds.length > 0) {
          map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
        }

        mapInstanceRef.current = map;
        setIsLoading(false);
      } catch {
        setError("Failed to initialise map");
        setIsLoading(false);
      }
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [leafletLoaded, areas]);

  if (!leafletLoaded || isLoading) {
    return (
      <div
        ref={mapRef}
        className="w-full h-[500px] bg-surface rounded-2xl border border-border-light flex items-center justify-center"
        role="status"
        aria-label="Loading distribution map"
      >
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-10 w-10 border-3 border-primary border-t-transparent mx-auto" />
          <p className="text-body text-text-secondary">Loading distribution map…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        ref={mapRef}
        className="w-full h-[500px] bg-surface rounded-2xl border border-border-light flex items-center justify-center p-8"
        role="alert"
        aria-label="Map error"
      >
        <div className="text-center space-y-4">
          <AlertCircle className="h-12 w-12 text-warning mx-auto" aria-hidden="true" />
          <p className="text-body text-text-secondary">{error}</p>
          <p className="text-body-sm text-text-muted">
            Please try again later or contact us for delivery information.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mapRef}
      className="w-full h-[500px] bg-surface rounded-2xl border border-border-light overflow-hidden"
      role="application"
      aria-label="Interactive distribution map showing confirmed delivery areas"
    />
  );
}