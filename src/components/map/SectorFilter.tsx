import { SectorType } from "@/types";
import { Button } from "@/components/ui/button";
import { Globe2, Route, HeartPulse, GraduationCap, Droplets, ShieldCheck, Trophy, Store, Zap, Sprout, Fuel } from "lucide-react";

interface SectorFilterProps {
  selectedSector: SectorType | "all";
  onSectorChange: (sector: SectorType | "all") => void;
}
const sectors = [
  { key: "all", label: "All sectors", icon: Globe2 },
  { key: "transport", label: "Transport", icon: Route },
  { key: "health", label: "Health", icon: HeartPulse },
  { key: "education", label: "Education", icon: GraduationCap },
  { key: "water", label: "Water", icon: Droplets },
  { key: "security", label: "Security", icon: ShieldCheck },
  { key: "sports", label: "Sports", icon: Trophy },
  { key: "energy", label: "Energy", icon: Zap },
  { key: "agriculture", label: "Agriculture", icon: Sprout },
  { key: "oil", label: "Oil & refinery", icon: Fuel },
  { key: "trade", label: "Trade", icon: Store },
] as const;
export default function SectorFilter({ selectedSector, onSectorChange }: SectorFilterProps) {
  return <div className="bg-background">
    <p className="text-xs uppercase tracking-widest font-bold mb-3">Explore by sector</p>
    <div className="flex flex-wrap gap-2">{sectors.map(sector => <Button key={sector.key} size="sm" variant={selectedSector === sector.key ? "default" : "outline"} aria-pressed={selectedSector === sector.key} onClick={() => onSectorChange(sector.key)} className="text-xs"><sector.icon className="h-4 w-4" />{sector.label}</Button>)}</div>
  </div>;
}
