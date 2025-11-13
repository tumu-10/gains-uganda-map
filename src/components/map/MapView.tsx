import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { District } from "@/types";

// Fix for default marker icons in React Leaflet
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

interface MapViewProps {
  districts: District[];
  onDistrictClick: (district: District) => void;
  selectedDistrict: District | null;
}

// Custom component to handle map re-centering (removed to avoid context issues)
// function MapUpdater({ center }: { center: LatLngExpression }) {
//   const map = useMap();
//   useEffect(() => {
//     map.flyTo(center, 9, { duration: 1.5 });
//   }, [center, map]);
//   return null;
// }

const MapView = ({ districts, onDistrictClick, selectedDistrict }: MapViewProps) => {
  const ugandaCenter: LatLngExpression = [1.3733, 32.2903];
  const [mapCenter, setMapCenter] = useState<LatLngExpression>(ugandaCenter);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (selectedDistrict) {
      setMapCenter(selectedDistrict.coordinates as LatLngExpression);
    }
  }, [selectedDistrict]);

  // Create custom icon for markers
  const customIcon = new L.Icon({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  if (!mounted) return <div className="h-full w-full rounded-lg overflow-hidden shadow-lg" />;

  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-lg">
      <MapContainer
        center={ugandaCenter}
        zoom={7}
        style={{ height: "100%", width: "100%" }}
        className="z-0"
      >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {districts.map((district) => (
              <Marker
                key={district.id}
                position={district.coordinates as LatLngExpression}
                icon={customIcon}
                eventHandlers={{
                  click: () => onDistrictClick(district),
                }}
              >
                <Popup>
                  <div className="p-2">
                    <h3 className="font-bold text-lg text-secondary">{district.name}</h3>
                    <p className="text-sm text-muted-foreground">{district.region} Region</p>
                    <button
                      onClick={() => onDistrictClick(district)}
                      className="mt-2 text-primary text-sm font-medium hover:underline"
                    >
                      View Details →
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}
      </MapContainer>
    </div>
  );
};

export default MapView;
