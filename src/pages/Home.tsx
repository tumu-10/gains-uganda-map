import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowRight, MapPin, Route, HeartPulse, GraduationCap, Droplets, ShieldCheck, Trophy, Store, Map as MapIcon } from "lucide-react";
import HeroSlideshow from "@/components/HeroSlideshow";
import gainsData from "@/data/gains.json";
import airport from "@/assets/media/kabalega-first-flight.jpeg.asset.json";
import bridge from "@/assets/achievements/jinja-bridge-after.jpg";
import hospital from "@/assets/achievements/mulago-hospital-after.jpg";

const sectors = [
  { name: "Transport", description: "Roads, bridges & regional connections", icon: Route },
  { name: "Health", description: "Hospitals & community healthcare", icon: HeartPulse },
  { name: "Education", description: "Schools, universities & skills", icon: GraduationCap },
  { name: "Water", description: "Clean water & better sanitation", icon: Droplets },
  { name: "Security", description: "Safer communities & public services", icon: ShieldCheck },
  { name: "Sports", description: "Stadiums & spaces for the next generation", icon: Trophy },
  { name: "Trade", description: "Markets, enterprise & local industry", icon: Store },
];
const projects = [
  { image: airport.url, title: "Kabalega International Airport", location: "Hoima", category: "Transport", description: "First passenger flights arrived in 2026, with full operationalisation and a larger terminal still in progress." },
  { image: bridge, title: "Source of the Nile Bridge", location: "Jinja", category: "Infrastructure", description: "A landmark crossing of the Victoria Nile, linking communities across eastern Uganda." },
  { image: hospital, title: "Mulago National Referral Hospital", location: "Kampala", category: "Health", description: "Specialist healthcare and expanded medical facilities at Uganda’s national referral hospital." },
];

export default function Home() {
  const [text, setText] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const interval = setInterval(() => setText(i => (i + 1) % 2), 5000);
    return () => clearInterval(interval);
  }, [reduced]);
  const projectCount = gainsData.reduce((sum, district) => sum + Object.values(district.gains).reduce((n, items) => n + items.length, 0), 0);
  return <div className="bg-background">
    <section className="relative min-h-[650px] lg:min-h-[680px] flex items-center overflow-hidden bg-hero text-hero-foreground">
      <HeroSlideshow />
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 sm:px-10 pt-14 pb-24 pointer-events-none">
        <motion.div initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-[900px]">
          <div className="flex items-center gap-3 mb-7 text-xs font-bold uppercase tracking-widest"><span className="h-px w-9 bg-primary-glow" />Uganda. A nation moving forward.</div>
          <div className="hero-title-frame">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h1 key={text} className="display-title" initial={{ opacity: 0, y: reduced ? 0 : 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -28 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                {text === 0 ? <>Protecting<br />the <span className="text-primary-glow">Gains.</span></> : <>Uganda’s progress.<br /><span className="text-primary-glow">Visualized.</span></>}
              </motion.h1>
            </AnimatePresence>
          </div>
          <p className="mt-6 max-w-[470px] text-base sm:text-lg leading-relaxed text-hero-foreground/85">The places. The people. The progress. Discover the developments shaping Uganda, district by district.</p>
          <div className="mt-8 flex flex-wrap gap-3 pointer-events-auto">
            <Button asChild size="lg" className="h-12 rounded-sm px-6 font-bold"><Link to="/map"><MapIcon />Explore the map<ArrowUpRight className="ml-3" /></Link></Button>
            <Button asChild size="lg" variant="hero" className="h-12 rounded-sm px-5 font-semibold"><Link to="/achievements">See the achievements<ArrowRight /></Link></Button>
          </div>
        </motion.div>
      </div>
      <div className="absolute right-10 top-9 z-10 hidden lg:flex gap-2 items-center text-xs uppercase tracking-widest text-hero-foreground/75"><MapPin className="h-4 w-4 text-primary-glow" />The Uganda development atlas</div>
    </section>

    <section className="border-b border-border bg-primary text-primary-foreground">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 grid grid-cols-2 md:grid-cols-4">
        {[{ value: String(gainsData.length).padStart(2, "0"), label: "Districts on the map" }, { value: `${projectCount}`, label: "Recorded achievements" }, { value: String(new Set(gainsData.flatMap(d => Object.keys(d.gains))).size).padStart(2, "0"), label: "Development sectors" }, { value: "01", label: "Shared future" }].map((stat, i) => <div key={stat.label} className={`py-7 md:py-8 ${i % 2 === 1 ? "pl-6 border-l border-primary-foreground/20" : ""} md:pl-7 md:border-l md:first:border-l-0 md:first:pl-0`}><p className="text-4xl lg:text-5xl font-extrabold tabular-nums">{stat.value}<span className="text-lg ml-2">{i === 1 ? "+" : ""}</span></p><p className="mt-2 text-xs sm:text-sm font-medium">{stat.label}</p></div>)}
      </div>
    </section>

    <section className="section-space max-w-[1600px] mx-auto px-6 sm:px-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
        <div><p className="section-kicker">01 / In focus</p><h2 className="section-title mt-3">Progress you<br />can put a place to.</h2></div>
        <div className="max-w-sm"><p className="text-muted-foreground text-base leading-relaxed mb-4">From new connections to stronger public services, explore the projects changing everyday life.</p><Button asChild variant="link" className="px-0 text-foreground font-bold"><Link to="/achievements">All achievements <ArrowUpRight /></Link></Button></div>
      </div>
      <div className="grid md:grid-cols-3 gap-7">
        {projects.map((project, i) => <motion.article key={project.title} initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="group">
          <Link to={`/achievements?q=${encodeURIComponent(project.location)}`} className="block relative aspect-[4/3] overflow-hidden rounded-sm bg-muted"><img src={project.image} alt={project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]" /><span className="absolute top-4 left-4 bg-background text-foreground text-xs font-bold px-3 py-1.5 rounded-sm">{project.category}</span><span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-primary text-primary-foreground rounded-sm"><ArrowUpRight className="h-5 w-5" /></span></Link>
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground mt-5"><MapPin className="h-3.5 w-3.5" />{project.location}</p>
          <h3 className="text-2xl font-bold leading-tight mt-2"><Link to={`/achievements?q=${encodeURIComponent(project.location)}`} className="hover:underline underline-offset-4">{project.title}</Link></h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        </motion.article>)}
      </div>
    </section>

    <section className="bg-secondary text-secondary-foreground section-space">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row gap-7 justify-between mb-10"><div><p className="section-kicker text-primary-glow">02 / Across every sector</p><h2 className="section-title mt-3">Different sectors.<br />One bigger picture.</h2></div><p className="max-w-sm text-secondary-foreground/70 leading-relaxed md:self-end">Follow Uganda’s development through the roads we travel, the care we receive and the communities we call home.</p></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-secondary-foreground/20">
          {sectors.map((sector, i) => <Link to={`/map?sector=${sector.name.toLowerCase()}`} key={sector.name} className="group border-b border-secondary-foreground/20 py-7 sm:pr-7 hover:bg-secondary-foreground/5 transition-colors"><div className="flex items-center justify-between pr-5"><sector.icon className="h-7 w-7 text-primary-glow" strokeWidth={1.5} /><span className="text-xs text-secondary-foreground/40">0{i + 1}</span></div><h3 className="text-xl font-bold mt-5 flex gap-3 items-center">{sector.name}<ArrowUpRight className="h-4 w-4 text-primary-glow transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></h3><p className="mt-2 text-sm text-secondary-foreground/60 leading-relaxed">{sector.description}</p></Link>)}
          <div className="py-7 flex flex-col justify-center items-start sm:pl-5"><p className="text-lg font-bold mb-4">Find your district.</p><Button asChild><Link to="/map">Open the map<ArrowUpRight /></Link></Button></div>
        </div>
      </div>
    </section>

    <section className="section-space bg-muted">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 flex flex-col md:flex-row md:items-center justify-between gap-7"><div><p className="section-kicker">03 / Your community matters</p><h2 className="section-title mt-3">Local stories.<br />National progress.</h2><p className="text-muted-foreground mt-5 max-w-lg leading-relaxed">Explore achievements in your district or share what you see in your community. Every perspective adds to the picture.</p></div><div className="flex flex-wrap gap-3"><Button asChild size="lg"><Link to="/map">Find my district<ArrowUpRight /></Link></Button><Button asChild size="lg" variant="outline"><Link to="/feedback">Share feedback<ArrowRight /></Link></Button></div></div>
    </section>
  </div>;
}
