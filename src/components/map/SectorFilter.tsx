import { SectorType } from "@/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface SectorFilterProps {
  selectedSector: SectorType | "all";
  onSectorChange: (sector: SectorType | "all") => void;
}

const sectors: Array<{ key: SectorType | "all"; label: string; icon: string }> = [
  { key: "all", label: "All Sectors", icon: "🌍" },
  { key: "transport", label: "Transport", icon: "🛣️" },
  { key: "health", label: "Health", icon: "🏥" },
  { key: "education", label: "Education", icon: "🎓" },
  { key: "water", label: "Water", icon: "💧" },
  { key: "security", label: "Security", icon: "🛡️" },
  { key: "sports", label: "Sports", icon: "⚽" },
  { key: "trade", label: "Trade", icon: "🏪" },
];

const SectorFilter = ({ selectedSector, onSectorChange }: SectorFilterProps) => {
  return (
    <Card className="p-4 bg-background/95 backdrop-blur-sm shadow-lg">
      <h3 className="font-semibold text-sm text-muted-foreground mb-3">Filter by Sector</h3>
      <div className="flex flex-wrap gap-2">
        {sectors.map((sector) => (
          <Button
            key={sector.key}
            variant={selectedSector === sector.key ? "default" : "outline"}
            size="sm"
            onClick={() => onSectorChange(sector.key)}
            className="text-xs"
          >
            <span className="mr-1.5">{sector.icon}</span>
            {sector.label}
          </Button>
        ))}
      </div>
    </Card>
  );
};

export default SectorFilter;
