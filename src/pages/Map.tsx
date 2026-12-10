import { useState } from "react";
import { District, SectorType } from "@/types";
import gainsData from "@/data/gains.json";
import MapView from "@/components/map/MapView";
import DistrictPanel from "@/components/map/DistrictPanel";
import SectorFilter from "@/components/map/SectorFilter";
import ErrorBoundary from "@/components/common/ErrorBoundary";

const MapPage = () => {
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [selectedSector, setSelectedSector] = useState<SectorType | "all">("all");

  const districts = gainsData as District[];

  const handleDistrictClick = (district: District) => {
    setSelectedDistrict(district);
  };

  const handleClose = () => {
    setSelectedDistrict(null);
  };

  return (
    <ErrorBoundary>
      <div className="relative h-[calc(100dvh-4rem)]">
        {/* Filter Panel */}
        <div className="absolute top-4 left-4 z-30 max-w-xs md:max-w-md">
          <SectorFilter selectedSector={selectedSector} onSectorChange={setSelectedSector} />
        </div>

        {/* Map */}
        <MapView 
          districts={districts} 
          onDistrictClick={handleDistrictClick} 
          selectedDistrict={selectedDistrict}
          selectedSector={selectedSector}
        />

        {/* District Details Panel */}
        <DistrictPanel district={selectedDistrict} onClose={handleClose} selectedSector={selectedSector} />

        {/* Instructions Overlay */}
        {!selectedDistrict && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="bg-secondary text-secondary-foreground px-6 py-3 rounded-full shadow-lg animate-bounce-subtle">
              <p className="text-sm font-medium">🗺️ Click on any marker to explore district achievements</p>
            </div>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
};

export default MapPage;
