import { useEffect, useRef } from "react";
import type { LatLngExpression } from "leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { District, SectorType } from "@/types";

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
  selectedSector?: SectorType | "all";
}

const ugandaCenter: LatLngExpression = [1.3733, 32.2903];

export default function MapInner({ districts, onDistrictClick, selectedSector = "all" }: MapInnerProps) {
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

  // Update markers when districts or sector changes
  useEffect(() => {
    if (!mapRef.current || !markersLayerRef.current) return;

    const layer = markersLayerRef.current;
    layer.clearLayers();

    // Filter districts based on selected sector
    const filteredDistricts = selectedSector === "all" 
      ? districts 
      : districts.filter(district => {
          const sectorGains = district.gains[selectedSector as SectorType];
          return sectorGains && sectorGains.length > 0;
        });

    const customIcon = new L.Icon({
      iconUrl: markerIcon,
      iconRetinaUrl: markerIcon2x,
      shadowUrl: markerShadow,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });

    // Create custom colored icons based on sector
    const getSectorColor = (sector: SectorType | "all") => {
      const colors: Record<SectorType | "all", string> = {
        all: "#3b82f6",
        transport: "#f97316",
        health: "#10b981",
        education: "#8b5cf6",
        water: "#06b6d4",
        security: "#ef4444",
        sports: "#f59e0b",
        trade: "#ec4899",
        infrastructure: "#6366f1"
      };
      return colors[sector];
    };

    filteredDistricts.forEach((district) => {
      const color = getSectorColor(selectedSector || "all");
      
      // Create colored icon using CSS
      const coloredIcon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div style="
            background-color: ${color};
            width: 25px;
            height: 41px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            border: 2px solid white;
            box-shadow: 0 2px 5px rgba(0,0,0,0.3);
          ">
            <div style="
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%) rotate(45deg);
              color: white;
              font-size: 16px;
            ">📍</div>
          </div>
        `,
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
      });

      const marker = L.marker(district.coordinates as LatLngExpression, { icon: coloredIcon });
      
      let popupContent = `
        <div class="p-2">
          <h3 class="font-bold text-lg">${district.name}</h3>
          <p class="text-sm">${district.region} Region</p>`;
      
      if (selectedSector !== "all") {
        const sectorGains = district.gains[selectedSector as SectorType];
        popupContent += `
          <div class="mt-2 text-xs">
            <strong>${selectedSector.toUpperCase()} Projects:</strong>
            <ul class="list-disc ml-4 mt-1">
              ${sectorGains.slice(0, 3).map(gain => `<li>${gain}</li>`).join('')}
            </ul>
          </div>`;
      }
      
      popupContent += `
          <button data-district-id="${district.id}" class="mt-2 text-primary text-sm font-medium underline">View Details →</button>
        </div>`;
      
      marker.bindPopup(popupContent);
      marker.on("click", () => onDistrictClick(district));
      layer.addLayer(marker);
    });
  }, [districts, onDistrictClick, selectedSector]);

  return <div ref={mapContainerRef} className="h-full w-full rounded-lg overflow-hidden shadow-lg" style={{ zIndex: 1 }} />;
}

