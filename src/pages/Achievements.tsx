import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ExternalLink, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { achievements } from "@/data/infrastructure";
import { programmes, genMkProfile } from "@/data/programmes";
import AchievementDetailModal from "@/components/map/AchievementDetailModal";
import stadium from "@/assets/achievements/hoima-stadium-after.jpg";

type Detail = NonNullable<React.ComponentProps<typeof AchievementDetailModal>["achievement"]> & { location: string };
const tabs = [{ id: "infrastructure", label: "Infrastructure" }, { id: "programmes", label: "Programmes" }, { id: "youth", label: "Gen. MK" }];
export default function Achievements() {
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") || "infrastructure";
  const sector = params.get("sector") || "all";
  const search = params.get("q") || "";
  const [selected, setSelected] = useState<Detail | null>(null);
  const update = (key: string, value: string) => setParams(previous => { const next = new URLSearchParams(previous); next.set(key, value); return next; }, { replace: true });
  const records = tab === "programmes" ? programmes.map(p => ({ title: p.title, category: p.theme, location: p.location, status: p.status, beforeImage: p.images[0].src, afterImage: p.images[0].src, images: p.images.map(i => i.src), captions: p.images.map(i => i.caption), description: p.summary, details: p.details, facts: p.facts, futureVision: p.next, sources: p.sources })) : achievements.map(a => ({ title: a.title, category: a.category, location: a.location, status: a.year, beforeImage: a.beforeImages[0], afterImage: a.afterImages[0], images: [...a.beforeImages, ...a.afterImages], captions: [...(a.beforeCaptions ?? a.beforeImages.map(() => "Project photograph")), ...(a.afterCaptions ?? a.afterImages.map(() => "Project photograph"))], description: a.description, details: a.details, impact: a.impact, facts: a.facts, futureVision: a.futureVision, sources: a.sources }));
  const filtered = records.filter(p => (sector === "all" || p.category === sector) && `${p.title} ${p.location} ${p.description}`.toLowerCase().includes(search.toLowerCase()));
  const categories = Array.from(new Set(records.map(p => p.category)));
  return <div className="bg-background">
    <section className="relative overflow-hidden bg-hero text-hero-foreground">
      <img src={stadium} alt="Hoima City Stadium" className="absolute inset-0 h-full w-full object-cover" />
      <div className="hero-scrim absolute inset-0" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="container relative px-4 py-20 md:py-28">
        <p className="section-kicker text-primary">Uganda • The development ledger</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">National achievements.<br /><span className="text-primary">Local stories.</span></h1>
        <p className="mt-5 max-w-xl text-lg text-hero-foreground/85">From farms and factories to stadiums and energy. Explore projects, public programmes, and the plans ahead.</p>
        <Button asChild className="mt-6"><Link to="/map">Explore by district <ArrowRight className="h-4 w-4" /></Link></Button>
      </motion.div>
      <div className="flag-rule relative h-2" />
    </section>
    <div className="container px-4 py-10 md:py-14">
      <div className="mb-8 flex gap-2 border-b" role="tablist" aria-label="Achievement sections">{tabs.map(t => <Button key={t.id} role="tab" aria-selected={tab === t.id} variant="ghost" className={`rounded-none border-b-2 px-3 sm:px-6 ${tab === t.id ? "border-primary bg-accent" : "border-transparent"}`} onClick={() => setParams(previous => { const next = new URLSearchParams(previous); next.set("tab", t.id); next.set("sector", "all"); next.delete("q"); return next; }, { replace: true })}>{t.label}</Button>)}</div>
      {tab !== "youth" ? <>
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row">
          <div className="flex flex-wrap gap-2">{["all", ...categories].map(c => <Button key={c} size="sm" variant={sector === c ? "default" : "outline"} aria-pressed={sector === c} onClick={() => update("sector", c)} className="capitalize">{c === "all" ? "All projects" : c}</Button>)}</div>
          <div className="relative w-full lg:max-w-xs"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><Input aria-label="Search projects" placeholder="Project or place" value={search} onChange={e => update("q", e.target.value)} className="pl-9" /></div>
        </div>
        <p className="mb-5 text-sm text-muted-foreground">{filtered.length} projects · Prototype summaries; check linked sources for updates</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map((p, i) => <motion.div key={p.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .45, delay: (i % 3) * .06 }}>
          <Button variant="ghost" aria-label={`Open ${p.title}`} onClick={() => setSelected(p)} className="group flex h-full w-full flex-col items-stretch justify-start overflow-hidden rounded-md border bg-card p-0 text-left whitespace-normal transition-all duration-300 hover:-translate-y-1 hover:bg-card hover:shadow-lg">
            <div className="relative h-56 w-full overflow-hidden"><img src={p.afterImage} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /><Badge className="absolute left-3 top-3 bg-hero text-hero-foreground">{p.status}</Badge><span className="absolute bottom-3 right-3 bg-hero/80 px-2 py-1 text-xs text-hero-foreground">{p.images.length} photos</span></div>
            <div className="flag-rule h-1 w-full" />
            <div className="flex flex-1 flex-col p-5"><p className="mb-2 flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3 w-3" />{p.location}</p><h2 className="mb-3 text-xl font-bold leading-tight">{p.title}</h2><p className="flex-1 text-sm font-normal leading-relaxed text-muted-foreground">{p.description}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">View details & images <ArrowRight className="h-4 w-4" /></span></div>
          </Button>
        </motion.div>)}</div>
        {!filtered.length && <div className="py-16 text-center"><p className="mb-4 text-muted-foreground">No projects match your search.</p><Button variant="outline" onClick={() => { update("q", ""); update("sector", "all"); }}>Clear filters</Button></div>}
      </> : <div className="grid overflow-hidden rounded-md bg-hero text-hero-foreground lg:grid-cols-[2fr_3fr]">
        <div className="relative min-h-[440px]"><img src={genMkProfile.image} alt={genMkProfile.name} className="absolute inset-0 h-full w-full object-cover object-top" /><p className="absolute bottom-3 left-3 bg-hero/80 px-2 py-1 text-xs">{genMkProfile.imageCredit}</p></div>
        <div className="p-6 md:p-10"><div className="flag-rule mb-6 h-1.5 w-28" /><p className="section-kicker text-primary">Public profile & civic themes</p><h2 className="text-3xl font-bold md:text-4xl">{genMkProfile.name}</h2><p className="mt-2 text-sm text-hero-foreground/70">{genMkProfile.role}</p><p className="mt-5 leading-relaxed">{genMkProfile.summary}</p><p className="mt-6 text-sm text-hero-foreground/70">The PLU's published founding statement describes these civic aims:</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">{genMkProfile.calls.map((c, i) => <motion.div key={c.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }} className="border-t border-hero-foreground/20 pt-4"><h3 className="font-bold text-primary">{c.title}</h3><p className="mt-2 text-sm text-hero-foreground/85">{c.text}</p></motion.div>)}</div>
          <div className="mt-8 space-y-2">{genMkProfile.sources.map(s => <a key={s.url} href={s.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm underline underline-offset-4">{s.label}<ExternalLink className="h-3.5 w-3.5" /></a>)}</div>
        </div>
      </div>}
    </div>
    {selected && <AchievementDetailModal achievement={selected} districtName={selected.location} onClose={() => setSelected(null)} />}
  </div>;
}
