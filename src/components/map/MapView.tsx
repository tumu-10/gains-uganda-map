import { lazy, Suspense } from "react";
import type { District, SectorType } from "@/types";
const MapInner = lazy(() => import("./MapInner"));
interface Props { districts: District[]; onDistrictClick: (district: District) => void; selectedDistrict: District | null; selectedSector?: SectorType | "all"; satellite?: boolean; resetKey?: number; }
export default function MapView(props: Props) { return <div className="relative z-10 h-full w-full"><Suspense fallback={<div role="status" className="flex h-full items-center justify-center bg-muted text-muted-foreground">Opening Uganda map…</div>}><MapInner {...props} /></Suspense></div>; }
