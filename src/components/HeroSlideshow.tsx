import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import airport from "@/assets/achievements/hoima-airport-after.jpg";
import bridge from "@/assets/achievements/jinja-bridge-after.jpg";
import hospital from "@/assets/achievements/mulago-hospital-after.jpg";
import energy from "@/assets/slideshow/energy-development.jpg";
import wildlife from "@/assets/slideshow/wildlife-conservation.jpg";

const slides = [
  { image: airport, title: "Kabalega International Airport", location: "Hoima · Western Uganda", sector: "CONNECTIVITY" },
  { image: bridge, title: "Source of the Nile Bridge", location: "Jinja · Eastern Uganda", sector: "INFRASTRUCTURE" },
  { image: hospital, title: "Mulago National Referral Hospital", location: "Kampala · Central Uganda", sector: "HEALTHCARE" },
  { image: energy, title: "Hydropower development", location: "Uganda · Energy", sector: "ENERGY" },
  { image: wildlife, title: "Our natural heritage", location: "Uganda · Wildlife", sector: "CONSERVATION" },
];

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (paused || reduced) return;
    const timer = setInterval(() => setCurrent((i) => (i + 1) % slides.length), 7000);
    return () => clearInterval(timer);
  }, [paused, reduced]);
  const slide = slides[current];
  return <>
    <div className="absolute inset-0 overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.img key={current} src={slide.image} alt={slide.title} className="absolute h-full w-full object-cover object-center"
          initial={{ opacity: 0, scale: reduced ? 1 : 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: "linear" } }} />
      </AnimatePresence>
      <div className="hero-scrim absolute inset-0" />
    </div>
    <div className="absolute bottom-6 right-6 z-20 hidden max-w-[360px] text-hero-foreground lg:block">
      <p className="text-xs font-bold tracking-widest text-primary-glow mb-2">{slide.sector}</p>
      <p className="text-lg font-bold">{slide.title}</p>
      <p className="text-sm text-hero-foreground/70 mt-1">{slide.location}</p>
      <div className="flex items-center gap-3 mt-5">
        <Button variant="hero" size="icon" aria-label="Previous development" onClick={() => setCurrent((current + slides.length - 1) % slides.length)}><ArrowLeft /></Button>
        <span className="text-xs tabular-nums">0{current + 1} / 0{slides.length}</span>
        <Button variant="hero" size="icon" aria-label="Next development" onClick={() => setCurrent((current + 1) % slides.length)}><ArrowRight /></Button>
        <Button variant="hero" size="icon" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(!paused)}>{paused ? <Play /> : <Pause />}</Button>
      </div>
    </div>
    <div className="absolute bottom-6 left-6 sm:left-10 z-20 flex gap-2" role="group" aria-label="Development photographs">
      {slides.map((item, i) => <Button key={item.title} variant="hero" className={`h-2 min-h-0 rounded-none p-0 border-0 ${current === i ? "w-12 bg-primary-glow" : "w-6 bg-hero-foreground/40"}`} onClick={() => setCurrent(i)} aria-label={`Show ${item.title}`} aria-pressed={i === current} />)}
    </div>
  </>;
}
