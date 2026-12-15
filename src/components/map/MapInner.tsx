import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { District, SectorType } from "@/types";
interface Props { districts: District[]; onDistrictClick: (d: District) => void; selectedSector?: SectorType | "all"; selectedDistrict: District | null; satellite?: boolean; resetKey?: number; }
export default function MapInner({ districts, onDistrictClick, selectedDistrict, satellite = false, resetKey = 0 }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const [loading, setLoading] = useState(true);
  const [tileError, setTileError] = useState(false);
  useEffect(() => {
    if (!container.current) return;
    const instance = L.map(container.current, { center: [1.3733, 32.2903], zoom: 7, zoomControl: false, preferCanvas: true });
    L.control.zoom({ position: "topright" }).addTo(instance);
    map.current = instance; layer.current = L.layerGroup().addTo(instance);
    const resize = new ResizeObserver(() => instance.invalidateSize()); resize.observe(container.current);
    return () => { resize.disconnect(); instance.remove(); map.current = null; layer.current = null; };
  }, []);
  useEffect(() => {
    if (!map.current) return;
    setLoading(true); setTileError(false);
    const tiles = L.tileLayer(satellite ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: satellite ? "Tiles © Esri and partners" : '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map.current);
    tiles.on("load", () => setLoading(false)); tiles.on("tileerror", () => { setTileError(true); setLoading(false); });
    return () => { tiles.remove(); };
  }, [satellite]);
  useEffect(() => {
    if (!layer.current) return;
    layer.current.clearLayers();
    districts.forEach(d => {
      const icon = L.divIcon({ className: "district-marker", html: '<span class="district-marker-dot"></span>', iconSize: [28, 28], iconAnchor: [14, 14] });
      const marker = L.marker(d.coordinates, { icon, title: `Open ${d.name} achievements`, alt: `${d.name} achievements`, keyboard: true });
      marker.bindTooltip(d.name, { direction: "top", offset: [0, -12] });
      marker.on("click", () => onDistrictClick(d)); marker.addTo(layer.current as L.LayerGroup);
    });
  }, [districts, onDistrictClick]);
  useEffect(() => { if (selectedDistrict) map.current?.flyTo(selectedDistrict.coordinates, 9, { duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : .6 }); }, [selectedDistrict]);
  useEffect(() => { if (resetKey) map.current?.setView([1.3733, 32.2903], 7); }, [resetKey]);
  return <><div ref={container} className="h-full w-full" role="region" aria-label="Interactive Uganda district map" />{loading && <div role="status" className="pointer-events-none absolute right-14 top-4 z-[400] rounded-md bg-background px-3 py-2 text-xs shadow-md">Loading map tiles…</div>}{tileError && <div role="status" className="absolute bottom-3 right-3 z-[400] max-w-xs rounded-md bg-background p-2 text-xs">Some map tiles could not load. District markers and search remain available.</div>}</>;
}
