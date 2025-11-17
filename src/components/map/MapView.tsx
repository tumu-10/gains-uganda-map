import { useEffect, useState, lazy, Suspense } from "react";
import type { District, SectorType } from "@/types";

interface MapViewProps {
  districts: District[];
  onDistrictClick: (district: District) => void;
  selectedDistrict: District | null;
  selectedSector?: SectorType | "all";
}

// Lazily load all react-leaflet/leaflet code to ensure it only runs on the client
const MapInner = lazy(() => import("./MapInner"));

const MapView = ({ districts, onDistrictClick, selectedSector = "all" }: MapViewProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-full w-full rounded-lg overflow-hidden shadow-lg" />;

  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-lg relative z-10">
      <Suspense fallback={<div className="h-full w-full rounded-lg overflow-hidden shadow-lg" />}> 
        <MapInner districts={districts} onDistrictClick={onDistrictClick} selectedSector={selectedSector} />
      </Suspense>
    </div>
  );
};

export default MapView;

