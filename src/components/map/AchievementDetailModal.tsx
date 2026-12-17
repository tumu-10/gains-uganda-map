import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, MapPin, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Achievement {
  title: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  futureVision?: string;
  images?: string[];
  captions?: string[];
  details?: string;
  impact?: string;
  facts?: string[];
  sources?: { label: string; url: string }[];
}

interface AchievementDetailModalProps {
  achievement: Achievement | null;
  districtName: string;
  onClose: () => void;
}

const tabs = [
  { key: "overview", label: "Overview" },
  { key: "impact", label: "Impact" },
  { key: "next", label: "What's next" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

const AchievementDetailModal = ({ achievement, districtName, onClose }: AchievementDetailModalProps) => {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("overview");

  const images = achievement
    ? Array.from(new Set(achievement.images?.length ? achievement.images : [achievement.beforeImage, achievement.afterImage].filter(Boolean)))
    : [];

  useEffect(() => {
    setIndex(0);
    setTab("overview");
  }, [achievement?.title]);

  useEffect(() => {
    if (!achievement) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    dialog.current?.querySelector<HTMLButtonElement>('button[aria-label="Close project details"]')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        const controls = Array.from(dialog.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]') ?? []);
        const first = controls[0]; const last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && images.length) setIndex((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft" && images.length) setIndex((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [achievement, images.length, onClose]);

  if (!achievement) return null;

  const caption = achievement.captions?.[index] ?? (images.length > 1 && index === 0 && achievement.beforeImage === images[0] ? "Before" : "Project photograph");
  const nextText = achievement.futureVision ?? "Continued expansion, maintenance, and community monitoring through citizen feedback.";

  return (
    <AnimatePresence>
      <motion.div key="backdrop" className="fixed inset-0 z-[60] bg-hero/75 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <div className="pointer-events-none fixed inset-0 z-[61] flex items-center justify-center p-3 sm:p-6">
        <motion.div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={achievement.title}
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease }}
          className="pointer-events-auto flex max-h-[calc(100dvh-1.5rem)] w-full max-w-5xl flex-col overflow-hidden rounded-md bg-background shadow-2xl md:grid md:grid-cols-[1.15fr_1fr]"
        >
          <div className="relative h-64 shrink-0 bg-hero sm:h-80 md:h-auto md:min-h-[560px]">
            <AnimatePresence mode="wait">
              <motion.img key={images[index]} src={images[index]} alt={`${achievement.title}, image ${index + 1}`} className="absolute inset-0 h-full w-full object-cover" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} />
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-hero/90 to-transparent p-4 pt-16 text-hero-foreground">
              <p className="text-xs font-medium">{caption}</p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-xs tabular-nums">{index + 1} / {images.length}</span>
                {images.length > 1 && (
                  <div className="flex gap-2">
                    <Button size="icon" variant="hero" aria-label="Previous image" onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}><ChevronLeft className="h-4 w-4" /></Button>
                    <Button size="icon" variant="hero" aria-label="Next image" onClick={() => setIndex((i) => (i + 1) % images.length)}><ChevronRight className="h-4 w-4" /></Button>
                  </div>
                )}
              </div>
              {images.length > 1 && (
                <div className="mt-3 flex gap-1.5">
                  {images.map((img, i) => (
                    <Button variant="ghost" size="sm" key={img} aria-label={`Show image ${i + 1}`} onClick={() => setIndex(i)} className={`h-2 min-w-0 flex-1 rounded-full p-0 transition-colors ${i === index ? "bg-primary" : "bg-hero-foreground/35"}`} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex min-h-0 flex-col">
            <div className="flag-rule h-1.5 shrink-0" />
            <div className="flex items-start justify-between gap-4 border-b p-5">
              <div>
                <Badge variant="outline" className="mb-3 gap-1"><MapPin className="h-3 w-3" />{districtName}</Badge>
                <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{achievement.title}</h2>
              </div>
              <Button size="icon" variant="ghost" onClick={onClose} aria-label="Close project details"><X className="h-5 w-5" /></Button>
            </div>
            <div className="flex shrink-0 gap-1 border-b px-5" role="tablist">
              {tabs.map((t) => (
                <Button variant="ghost" key={t.key} role="tab" aria-selected={tab === t.key} onClick={() => setTab(t.key)} className={`h-auto rounded-none border-b-2 px-3 py-3 text-sm font-semibold transition-colors ${tab === t.key ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{t.label}</Button>
              ))}
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-5">
              <AnimatePresence mode="wait">
                <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease }} className="space-y-4 text-sm leading-relaxed">
                  {tab === "overview" && (<><p className="text-base">{achievement.description}</p>{achievement.details && <p className="text-muted-foreground">{achievement.details}</p>}</>)}
                  {tab === "impact" && (
                    <>
                      {achievement.impact && <p>{achievement.impact}</p>}
                      {achievement.facts?.length ? (
                        <ul className="space-y-2">{achievement.facts.map((f) => <li key={f} className="flex gap-3 rounded-md bg-muted p-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />{f}</li>)}</ul>
                      ) : !achievement.impact && <p className="text-muted-foreground">Impact figures for this project have not been published in this prototype yet.</p>}
                    </>
                  )}
                  {tab === "next" && <p className="rounded-md border-l-4 border-flag-red bg-muted p-4">{nextText}</p>}
                </motion.div>
              </AnimatePresence>
              {achievement.sources?.length ? (
                <div className="mt-6 border-t pt-4">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Sources</p>
                  <ul className="space-y-1.5">{achievement.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline">{s.label}<ExternalLink className="h-3.5 w-3.5" /></a></li>)}</ul>
                </div>
              ) : null}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AchievementDetailModal;
