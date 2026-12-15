import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
interface PreloaderProps { onComplete?: () => void; }
export default function Preloader({ onComplete }: PreloaderProps) {
  const reduced = useReducedMotion();
  useEffect(() => { const timer = window.setTimeout(() => onComplete?.(), reduced ? 250 : 1100); return () => window.clearTimeout(timer); }, [onComplete, reduced]);
  return <motion.div role="status" aria-label="Loading Protecting the Gains" initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-hero text-hero-foreground">
    <div className="w-full max-w-sm px-6 text-center"><motion.div initial={{ y: reduced ? 0 : 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-md bg-primary text-primary-foreground"><MapPin className="h-10 w-10" /></motion.div><p className="text-xs font-bold uppercase tracking-widest text-primary">Uganda</p><h1 className="mt-3 text-3xl font-bold">Protecting the Gains</h1><p className="mt-3 text-sm text-hero-foreground/65">Opening the development explorer</p><div className="mt-8 h-1 overflow-hidden bg-hero-foreground/15"><motion.div className="flag-rule h-full" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: reduced ? .15 : 1, ease: "easeInOut" }} /></div></div>
  </motion.div>;
}
