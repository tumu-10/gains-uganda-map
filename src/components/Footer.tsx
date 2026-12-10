import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return <footer className="bg-secondary text-secondary-foreground border-t border-secondary-foreground/15">
    <div className="mx-auto max-w-[1600px] px-6 sm:px-10 py-12">
      <div className="grid md:grid-cols-2 gap-10">
        <div><Link to="/" className="flex items-center gap-3 font-extrabold text-2xl"><MapPin className="text-primary h-8 w-8" />Protecting the Gains.</Link><p className="mt-5 max-w-sm text-secondary-foreground/60 leading-relaxed text-sm">Uganda’s development, district by district. The achievements of today and the possibilities of tomorrow.</p></div>
        <div className="grid grid-cols-2 gap-6"><div><p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Explore</p>{[{ text: "Interactive map", path: "/map" }, { text: "Achievements", path: "/achievements" }, { text: "About the project", path: "/about" }, { text: "Community feedback", path: "/feedback" }].map(item => <Link key={item.path} to={item.path} className="flex items-center gap-2 py-1.5 text-sm hover:text-primary transition-colors">{item.text}<ArrowUpRight className="h-3 w-3" /></Link>)}</div><div><p className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Get in touch</p><a href="mailto:info@protectingthegains.ug" className="text-sm break-all hover:underline">info@protectingthegains.ug</a><p className="mt-5 text-xs leading-relaxed text-secondary-foreground/50">Prototype content. Project details and proposed initiatives are illustrative and subject to verification.</p></div></div>
      </div>
      <div className="mt-10 border-t border-secondary-foreground/15 pt-5 flex flex-col sm:flex-row justify-between gap-3 text-xs text-secondary-foreground/50"><p>© {new Date().getFullYear()} Protecting the Gains</p><p>Uganda. A nation moving forward.</p></div>
    </div>
  </footer>;
}
