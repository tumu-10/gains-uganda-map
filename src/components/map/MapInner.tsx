import { useEffect, useRef } from "react";
import type { LatLngExpression } from "leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { District } from "@/types";

// Fix for default marker icons in Leaflet
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

let iconsPatched = false;
function ensureLeafletIconsPatched() {
  if (iconsPatched) return;
  // @ts-ignore - internal leaflet field
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
  });
  iconsPatched = true;
}

interface MapInnerProps {
  districts: District[];
  onDistrictClick: (district: District) => void;
}

const ugandaCenter: LatLngExpression = [1.3733, 32.2903];

export default function MapInner({ districts, onDistrictClick }: MapInnerProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  // Initialize map once
  useEffect(() => {
    ensureLeafletIconsPatched();

    if (mapRef.current || !mapContainerRef.current) return;

    const map = L.map(mapContainerRef.current as HTMLDivElement, {
      center: ugandaCenter as [number, number],
      zoom: 7,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Update markers when districts change
  useEffect(() => {
    if (!mapRef.current || !markersLayerRef.current) return;

    const layer = markersLayerRef.current;
    layer.clearLayers();

    const customIcon = new L.Icon({
      iconUrl: markerIcon,
      iconRetinaUrl: markerIcon2x,
      shadowUrl: markerShadow,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });

    districts.forEach((district) => {
      const marker = L.marker(district.coordinates as LatLngExpression, { icon: customIcon });
      const popupHtml = `
        <div class="p-2">
          <h3 class="font-bold text-lg">${district.name}</h3>
          <p class="text-sm">${district.region} Region</p>
          <button data-district-id="${district.id}" class="mt-2 text-primary text-sm font-medium underline">View Details →</button>
        </div>`;
      marker.bindPopup(popupHtml);
      marker.on("click", () => onDistrictClick(district));
      layer.addLayer(marker);
    });
  }, [districts, onDistrictClick]);

  return <div ref={mapContainerRef} className="h-full w-full rounded-lg overflow-hidden shadow-lg" style={{ zIndex: 1 }} />;
}

