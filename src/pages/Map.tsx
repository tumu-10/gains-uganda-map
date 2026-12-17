import { useCallback, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronDown, ChevronUp, Layers, RotateCcw, Search, ArrowUpRight } from "lucide-react";
import { District, SectorType } from "@/types";
import gainsData from "@/data/gains.json";
import MapView from "@/components/map/MapView";
import DistrictPanel from "@/components/map/DistrictPanel";
import SectorFilter from "@/components/map/SectorFilter";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function MapPage() {
  const [params, setParams] = useSearchParams();
  const [selected, setSelected] = useState<District | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [satellite, setSatellite] = useState(false);
  const [reset, setReset] = useState(0);
  const requestedSector = params.get("sector") || "all";
  const sector = (["all", "transport", "health", "education", "water", "security", "sports", "trade", "infrastructure", "energy", "agriculture", "oil"].includes(requestedSector) ? requestedSector : "all") as SectorType | "all";
  const query = params.get("q") || "";
  const update = (key: string, value: string) => setParams(previous => { const next = new URLSearchParams(previous); next.set(key, value); return next; }, { replace: true });
  const districts = (gainsData as District[]).filter(d => (sector === "all" || (d.gains[sector]?.length ?? 0) > 0) && `${d.name} ${d.region}`.toLowerCase().includes(query.toLowerCase()));
  const select = useCallback((district: District) => setSelected(district), []);
  const closeDistrict = useCallback(() => setSelected(null), []);
  return <ErrorBoundary><div className="relative h-[calc(100dvh-4rem)] overflow-hidden bg-muted">
    <MapView districts={districts} onDistrictClick={select} selectedDistrict={selected} selectedSector={sector} satellite={satellite} resetKey={reset} />
    <div className="absolute left-3 right-3 top-3 z-30 max-w-sm overflow-hidden rounded-md border bg-background shadow-lg sm:left-5 sm:top-5">
      <div className="flag-rule h-1" />
      <div className="p-4"><div className="mb-3 flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Uganda development atlas</p><h1 className="mt-1 text-xl font-bold">Find your district</h1></div><Button size="icon" variant="ghost" aria-label={expanded ? "Collapse map filters" : "Expand map filters"} aria-expanded={expanded} onClick={() => setExpanded(v => !v)}>{expanded ? <ChevronUp /> : <ChevronDown />}</Button></div>
        <div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><Input value={query} aria-label="Search districts" placeholder="District or region" onChange={e => update("q", e.target.value)} className="pl-9" /></div>
        {expanded && <div className="mt-4 max-h-[45dvh] overflow-y-auto"><SectorFilter selectedSector={sector} onSectorChange={s => update("sector", s)} /><div className="mt-4 grid grid-cols-2 gap-1">{districts.map(d => <Button key={d.id} variant="ghost" className="justify-start" onClick={() => select(d)}>{d.name}<ArrowUpRight className="ml-auto h-3.5 w-3.5" /></Button>)}</div></div>}
        {query && <div className="mt-2 max-h-44 overflow-y-auto">{districts.map(d => <Button key={d.id} variant="ghost" className="w-full justify-between" onClick={() => select(d)}>{d.name}<span className="text-xs text-muted-foreground">{d.region}</span></Button>)}{!districts.length && <p className="py-3 text-sm text-muted-foreground">No districts match. Try another name or sector.</p>}</div>}
      </div>
    </div>
    <div className="absolute bottom-20 right-3 z-30 flex flex-col gap-2"><Button size="icon" variant={satellite ? "default" : "outline"} title="Switch satellite view" aria-label="Toggle satellite view" aria-pressed={satellite} onClick={() => setSatellite(v => !v)}><Layers /></Button><Button size="icon" variant="outline" title="Reset map" aria-label="Reset map" onClick={() => { setReset(v => v + 1); setSelected(null); }}><RotateCcw /></Button></div>
    <div className="absolute bottom-7 left-3 right-3 z-20 flex max-w-lg items-center justify-between gap-3 rounded-md border bg-background px-4 py-3 shadow-md"><div><p className="text-sm font-semibold">{districts.length} districts · <span className="capitalize">{sector === "all" ? "All sectors" : sector}</span></p><p className="text-xs text-muted-foreground">Prototype coverage · not a national inventory</p></div><Button asChild variant="ghost" size="sm"><Link to="/achievements?tab=programmes">Projects<ArrowUpRight className="h-4 w-4" /></Link></Button></div>
    <DistrictPanel key={selected?.id || "closed"} district={selected} onClose={closeDistrict} selectedSector={sector} />
  </div></ErrorBoundary>;
}
