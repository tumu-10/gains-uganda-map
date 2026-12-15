import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, X, ArrowUpRight } from "lucide-react";
import { District, SectorType } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { achievements } from "@/data/infrastructure";
import { programmes } from "@/data/programmes";
import AchievementDetailModal from "./AchievementDetailModal";
type Detail = NonNullable<React.ComponentProps<typeof AchievementDetailModal>["achievement"]>;
interface Props { district: District | null; onClose: () => void; selectedSector: SectorType | "all"; }
export default function DistrictPanel({ district, onClose, selectedSector }: Props) {
  const [selected, setSelected] = useState<Detail | null>(null);
  if (!district) return null;
  const infrastructure = achievements.filter(a => a.location.toLowerCase().includes(district.name.toLowerCase()) && (selectedSector === "all" || a.category === selectedSector)).map(a => ({ title: a.title, beforeImage: a.beforeImages[0], afterImage: a.afterImages[0], images: [...a.beforeImages, ...a.afterImages], captions: [...a.beforeImages.map(() => "Earlier project photograph"), ...a.afterImages.map(() => "Project photograph")], description: a.description, details: a.details, impact: a.impact, sources: a.sources }));
  const regional = programmes.filter(p => p.location.toLowerCase().includes(district.name.toLowerCase()) && (selectedSector === "all" || p.theme === selectedSector || (selectedSector === "trade" && p.theme === "economy"))).map(p => ({ title: p.title, beforeImage: p.images[0].src, afterImage: p.images[0].src, images: p.images.map(i => i.src), captions: p.images.map(i => i.caption), description: p.summary, details: p.details, facts: p.facts, futureVision: p.next, sources: p.sources }));
  const cards = [...infrastructure, ...regional];
  const gains = Object.entries(district.gains).filter(([s, items]) => items?.length && (selectedSector === "all" || s === selectedSector));
  return <>
    <div className="fixed inset-x-0 bottom-0 top-16 z-40 bg-hero/65 backdrop-blur-sm" onClick={onClose} />
    <div className="pointer-events-none fixed inset-x-0 bottom-0 top-16 z-40 flex items-center justify-center p-3 sm:p-6">
      <div role="dialog" aria-modal="true" aria-label={`${district.name} achievements`} className="pointer-events-auto flex max-h-[calc(100dvh-6rem)] w-full max-w-3xl flex-col overflow-hidden rounded-md bg-background shadow-2xl">
        <div className="flag-rule h-1.5 shrink-0" />
        <div className="flex items-center justify-between gap-4 border-b bg-primary p-5 text-primary-foreground"><div><Badge variant="outline" className="mb-2 border-primary-foreground/30 text-primary-foreground"><MapPin className="mr-1 h-3 w-3" />{district.region}</Badge><h2 className="text-3xl font-bold">{district.name}</h2><p className="mt-1 text-sm">{cards.length} featured projects · <span className="capitalize">{selectedSector === "all" ? "All sectors" : selectedSector}</span></p></div><Button variant="ghost" size="icon" aria-label="Close district details" onClick={onClose}><X /></Button></div>
        <div className="min-h-0 overflow-y-auto p-5">
          {cards.length > 0 && <div className="mb-8 grid gap-4 sm:grid-cols-2">{cards.map(a => <Button key={a.title} aria-label={`View details ${a.title}`} variant="outline" onClick={() => setSelected(a)} className="group h-auto flex-col items-stretch overflow-hidden p-0 text-left whitespace-normal"><img src={a.afterImage} alt={a.title} className="h-40 w-full object-cover" /><div className="p-4"><h3 className="text-lg font-bold leading-tight">{a.title}</h3><p className="mt-2 text-sm font-normal text-muted-foreground">{a.description}</p><span className="mt-4 flex items-center gap-2 text-sm font-semibold">View details<ArrowUpRight className="h-4 w-4" /></span></div></Button>)}</div>}
          <p className="mb-4 text-xs text-muted-foreground">Local figures below are illustrative prototype data, not a verified inventory.</p>
          {gains.map(([sector, items]) => <section key={sector} className="border-t py-5"><h3 className="mb-3 flex items-center justify-between text-lg font-bold capitalize">{sector}<Badge variant="secondary">{items.length}</Badge></h3><ul className="space-y-2">{items.map((item: string) => <li key={item} className="flex gap-3 text-sm"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-primary" />{item}</li>)}</ul></section>)}
          {district.futureProjects?.length ? <section className="mt-3 border-l-4 border-flag-red bg-muted p-4"><h3 className="font-bold">Future plans · prototype</h3><ul className="mt-3 space-y-2 text-sm text-muted-foreground">{district.futureProjects.map(p => <li key={p}>{p}</li>)}</ul></section> : null}
          <Button asChild variant="outline" className="mt-6 w-full"><Link to="/achievements?tab=programmes">Explore national programmes<ArrowUpRight className="h-4 w-4" /></Link></Button>
        </div>
      </div>
    </div>
    {selected && <AchievementDetailModal achievement={selected} districtName={district.name} onClose={() => setSelected(null)} />}
  </>;
}
