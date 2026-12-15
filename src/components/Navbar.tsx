import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [{ name: "Home", path: "/" }, { name: "The Map", path: "/map" }, { name: "Achievements", path: "/achievements" }, { name: "About", path: "/about" }, { name: "Feedback", path: "/feedback" }];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return <nav className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background" aria-label="Main navigation">
    <div className="flag-rule absolute inset-x-0 top-0 h-1" />
    <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-5 sm:px-10">
      <Link to="/" className="flex items-center gap-3" aria-label="Protecting the Gains home">
        <span className="flex h-10 w-10 items-center justify-center bg-primary text-primary-foreground rounded-sm"><MapPin className="h-6 w-6" strokeWidth={2.5} /></span>
        <span className="text-sm font-extrabold uppercase leading-[1.15]">Protecting<br />the Gains<span className="text-primary-dark">.</span></span>
      </Link>
      <div className="hidden lg:flex h-full items-center gap-7">
        {navLinks.map(link => <Link key={link.path} to={link.path} aria-current={location.pathname === link.path ? "page" : undefined} className={`flex h-full items-center border-b-2 pt-0.5 text-sm font-semibold transition-colors ${location.pathname === link.path ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"}`}>{link.name}</Link>)}
      </div>
      <div className="flex items-center gap-3">
        <Button asChild className="hidden sm:inline-flex rounded-sm font-bold"><Link to="/map">Explore Uganda <ArrowUpRight /></Link></Button>
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X /> : <Menu />}</Button>
      </div>
    </div>
    {open && <div id="mobile-navigation" className="lg:hidden border-t border-border bg-background px-5 py-4 shadow-lg">
      {navLinks.map((link, i) => <Link key={link.path} to={link.path} className={`flex items-center justify-between border-b border-border py-4 text-xl font-bold ${location.pathname === link.path ? "text-primary-dark" : "text-foreground"}`}><span><span className="mr-4 text-xs text-muted-foreground">0{i + 1}</span>{link.name}</span><ArrowUpRight className="h-5 w-5" /></Link>)}
    </div>}
  </nav>;
}
