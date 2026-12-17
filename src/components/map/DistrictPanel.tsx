import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, MapPin, X } from "lucide-react";
import type { District, SectorType } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { achievements } from "@/data/infrastructure";
import { programmes } from "@/data/programmes";
import { districtVisuals, sectorVisuals } from "@/data/visuals";
import AchievementDetailModal from "./AchievementDetailModal";

type Detail = NonNullable<React.ComponentProps<typeof AchievementDetailModal>["achievement"]>;

interface Props {
  district: District | null;
  onClose: () => void;
  selectedSector: SectorType | "all";
}

export default function DistrictPanel({ district, onClose, selectedSector }: Props) {
  const [selected, setSelected] = useState<Detail | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!district || selected) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [district, onClose, selected]);

  if (!district) return null;

  const infrastructure = achievements
    .filter((a) => a.location.toLowerCase().includes(district.name.toLowerCase()) && (selectedSector === "all" || a.category === selectedSector))
    .map((a) => ({
      title: a.title,
      beforeImage: a.beforeImages[0],
      afterImage: a.afterImages[0],
      images: [...a.beforeImages, ...a.afterImages],
      captions: [
        ...(a.beforeCaptions ?? a.beforeImages.map(() => "Project photograph")),
        ...(a.afterCaptions ?? a.afterImages.map(() => "Project photograph")),
      ],
      description: a.description,
      details: a.details,
      impact: a.impact,
      facts: a.facts,
      futureVision: a.futureVision,
      sources: a.sources,
    }));

  const regional = programmes
    .filter((p) => p.location.toLowerCase().includes(district.name.toLowerCase()) && (selectedSector === "all" || p.theme === selectedSector || (selectedSector === "trade" && p.theme === "economy")))
    .map((p) => ({
      title: p.title,
      beforeImage: p.images[0].src,
      afterImage: p.images[0].src,
      images: p.images.map((i) => i.src),
      captions: p.images.map((i) => i.caption),
      description: p.summary,
      details: p.details,
      facts: p.facts,
      futureVision: p.next,
      sources: p.sources,
    }));

  const cards = [...infrastructure, ...regional];
  const gains = (Object.entries(district.gains) as [SectorType, string[] | undefined][])
    .filter(([sector, items]) => items?.length && (selectedSector === "all" || sector === selectedSector));
  const districtVisual = districtVisuals[district.id];

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 top-16 z-40 bg-hero/65 backdrop-blur-sm" onClick={onClose} />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 top-16 z-40 flex items-center justify-center p-2 sm:p-4 md:p-6">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${district.name} achievements`}
          className="pointer-events-auto flex max-h-[calc(100dvh-5rem)] w-full max-w-4xl flex-col overflow-hidden rounded-md bg-background shadow-2xl sm:max-h-[calc(100dvh-6rem)]"
        >
          <div className="flag-rule h-1.5 shrink-0" />
          <header className="relative min-h-[176px] shrink-0 overflow-hidden bg-hero text-hero-foreground sm:min-h-[208px]">
            {districtVisual && <img src={districtVisual.image} alt={districtVisual.caption} className="absolute inset-0 h-full w-full object-cover" />}
            <div className="absolute inset-0 bg-gradient-to-t from-hero via-hero/65 to-hero/10" />
            <Button
              ref={closeButton}
              variant="hero"
              size="icon"
              aria-label="Close district details"
              onClick={onClose}
              className="absolute right-3 top-3 z-10 bg-hero/55 sm:right-4 sm:top-4"
            >
              <X />
            </Button>
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
              <Badge variant="outline" className="mb-2 border-hero-foreground/35 bg-hero/35 text-hero-foreground">
                <MapPin className="mr-1 h-3 w-3" />{district.region} region
              </Badge>
              <h2 className="text-3xl font-extrabold leading-none sm:text-4xl">{district.name}</h2>
              <p className="mt-2 text-xs text-hero-foreground/80 sm:text-sm">
                {cards.length} featured {cards.length === 1 ? "project" : "projects"} · <span className="capitalize">{selectedSector === "all" ? "All sectors" : selectedSector}</span>
              </p>
              {districtVisual?.source && (
                <a href={districtVisual.source.url} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-[11px] text-hero-foreground/65 underline-offset-4 hover:underline">
                  {districtVisual.caption}<ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </header>

          <div className="min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-6">
            {cards.length > 0 ? (
              <section aria-labelledby="featured-projects" className="mb-8">
                <div className="mb-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="section-kicker text-muted-foreground">Verified project stories</p>
                    <h3 id="featured-projects" className="mt-1 text-xl font-bold">Featured in {district.name}</h3>
                  </div>
                  <Badge variant="secondary">{cards.length}</Badge>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {cards.map((achievement) => (
                    <Button
                      key={achievement.title}
                      aria-label={`View details ${achievement.title}`}
                      variant="outline"
                      onClick={() => setSelected(achievement)}
                      className="group h-auto flex-col items-stretch overflow-hidden p-0 text-left whitespace-normal"
                    >
                      <div className="relative h-44 w-full overflow-hidden bg-muted">
                        <img src={achievement.afterImage} alt={achievement.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                        <span className="absolute bottom-2 right-2 rounded-sm bg-hero/80 px-2 py-1 text-[11px] text-hero-foreground">{achievement.images?.length ?? 1} {(achievement.images?.length ?? 1) === 1 ? "photo" : "photos"}</span>
                      </div>
                      <div className="p-4">
                        <h4 className="text-lg font-bold leading-tight">{achievement.title}</h4>
                        <p className="mt-2 line-clamp-3 text-sm font-normal leading-relaxed text-muted-foreground">{achievement.description}</p>
                        <span className="mt-4 flex items-center gap-2 text-sm font-semibold">View details<ArrowUpRight className="h-4 w-4" /></span>
                      </div>
                    </Button>
                  ))}
                </div>
              </section>
            ) : (
              <p className="mb-6 rounded-md border bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
                No separately sourced featured project is listed for this filter yet. The sector cards below keep the district prototype figures separate from that verified project collection.
              </p>
            )}

            <section aria-labelledby="sector-summary">
              <div className="mb-4">
                <p className="section-kicker text-muted-foreground">District in pictures</p>
                <h3 id="sector-summary" className="mt-1 text-xl font-bold">Sector summary</h3>
                <p className="mt-2 max-w-2xl text-xs leading-relaxed text-muted-foreground">
                  Photographs illustrate each sector and are not site-specific evidence. Local figures are illustrative prototype data, not a verified inventory.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {gains.map(([sector, items]) => {
                  const visual = sectorVisuals[sector];
                  const list = items ?? [];
                  return (
                    <article key={sector} className="overflow-hidden rounded-md border bg-card">
                      <div className="relative h-36 overflow-hidden bg-muted sm:h-40">
                        <img src={visual.image} alt={visual.caption} loading="lazy" className="h-full w-full object-cover" />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-hero/85 to-transparent px-3 pb-2 pt-8">
                          <p className="line-clamp-2 text-[10px] leading-snug text-hero-foreground/85">{visual.caption}</p>
                        </div>
                        <Badge className="absolute left-3 top-3 bg-primary text-primary-foreground">{list.length} prototype {list.length === 1 ? "entry" : "entries"}</Badge>
                      </div>
                      <div className="p-4">
                        <h4 className="flex items-center justify-between text-lg font-bold capitalize">{sector}<span className="flag-rule h-1 w-12" aria-hidden="true" /></h4>
                        <ul className="mt-3 space-y-2">
                          {list.map((item) => (
                            <li key={item} className="flex gap-3 text-sm leading-relaxed"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary" />{item}</li>
                          ))}
                        </ul>
                        {visual.source && (
                          <a href={visual.source.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs text-muted-foreground underline-offset-4 hover:underline">
                            {visual.source.label}<ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {district.futureProjects?.length ? (
              <section className="mt-6 border-l-4 border-flag-red bg-muted p-4">
                <h3 className="font-bold">Future plans · prototype</h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">{district.futureProjects.map((project) => <li key={project}>{project}</li>)}</ul>
              </section>
            ) : null}
            <Button asChild variant="outline" className="mt-6 w-full"><Link to="/achievements?tab=programmes">Explore national programmes<ArrowUpRight className="h-4 w-4" /></Link></Button>
          </div>
        </div>
      </div>
      {selected && <AchievementDetailModal achievement={selected} districtName={district.name} onClose={() => setSelected(null)} />}
    </>
  );
}
