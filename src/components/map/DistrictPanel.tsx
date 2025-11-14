import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, MapPin } from "lucide-react";
import { District, SectorType } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DistrictPanelProps {
  district: District | null;
  onClose: () => void;
  selectedSector: SectorType | "all";
}

const sectorIcons: Record<SectorType, string> = {
  transport: "🛣️",
  health: "🏥",
  education: "🎓",
  water: "💧",
  security: "🛡️",
  sports: "⚽",
  trade: "🏪",
  infrastructure: "🏗️",
};

const sectorColors: Record<SectorType, string> = {
  transport: "bg-blue-100 text-blue-800 border-blue-200",
  health: "bg-green-100 text-green-800 border-green-200",
  education: "bg-purple-100 text-purple-800 border-purple-200",
  water: "bg-cyan-100 text-cyan-800 border-cyan-200",
  security: "bg-gray-100 text-gray-800 border-gray-200",
  sports: "bg-orange-100 text-orange-800 border-orange-200",
  trade: "bg-yellow-100 text-yellow-800 border-yellow-200",
  infrastructure: "bg-indigo-100 text-indigo-800 border-indigo-200",
};

const DistrictPanel = ({ district, onClose, selectedSector }: DistrictPanelProps) => {
  if (!district) return null;

  const gainsToShow =
    selectedSector === "all"
      ? Object.entries(district.gains)
      : [[selectedSector, district.gains[selectedSector]]];

  const totalGains = Object.values(district.gains).reduce(
    (acc, curr) => acc + curr.length,
    0
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed top-16 right-0 h-[calc(100vh-4rem)] w-full md:w-[450px] bg-background border-l border-border shadow-2xl z-40 overflow-hidden"
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="bg-primary p-6 text-secondary">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-5 h-5" />
                  <Badge variant="outline" className="bg-white/20 text-secondary border-white/30">
                    {district.region} Region
                  </Badge>
                </div>
                <h2 className="text-3xl font-bold">{district.name}</h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-secondary hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span>{totalGains} Total Achievements</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {/* Featured visual evidence (before → after) */}
            {(district.id === "hoima" || district.id === "kampala" || district.id === "mbarara") && (
              <div className="space-y-4 mb-8">
                <h3 className="text-base font-semibold">Featured Visual Evidence</h3>
                <p className="text-sm text-muted-foreground">Recent flagship projects with before/after comparison.</p>
                <div className="grid grid-cols-1 gap-4">
                  {district.id === "hoima" && (
                    <>
                      {/* Hoima City Stadium */}
                      <article className="rounded-lg border border-border bg-card">
                        <div className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">🏟️</span>
                            <h4 className="font-medium">Hoima City Stadium</h4>
                          </div>
                          <Badge variant="outline">Sports</Badge>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-4 pt-0">
                          <figure className="relative rounded-md overflow-hidden">
                            <img src={require("@/assets/achievements/hoima-stadium-before.jpg")} alt="Hoima City Stadium before" loading="lazy" className="w-full h-40 object-cover" />
                            <figcaption className="absolute bottom-0 left-0 right-0 bg-background/70 text-xs px-2 py-1">Before</figcaption>
                          </figure>
                          <figure className="relative rounded-md overflow-hidden">
                            <img src={require("@/assets/achievements/hoima-stadium-after.jpg")} alt="Hoima City Stadium after" loading="lazy" className="w-full h-40 object-cover" />
                            <figcaption className="absolute bottom-0 left-0 right-0 bg-background/70 text-xs px-2 py-1">After</figcaption>
                          </figure>
                        </div>
                      </article>
                      {/* Hoima International Airport */}
                      <article className="rounded-lg border border-border bg-card">
                        <div className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">✈️</span>
                            <h4 className="font-medium">Hoima International Airport</h4>
                          </div>
                          <Badge variant="outline">Infrastructure</Badge>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-4 pt-0">
                          <figure className="relative rounded-md overflow-hidden">
                            <img src={require("@/assets/achievements/hoima-airport-before.jpg")} alt="Hoima Airport before" loading="lazy" className="w-full h-40 object-cover" />
                            <figcaption className="absolute bottom-0 left-0 right-0 bg-background/70 text-xs px-2 py-1">Before</figcaption>
                          </figure>
                          <figure className="relative rounded-md overflow-hidden">
                            <img src={require("@/assets/achievements/hoima-airport-after.jpg")} alt="Hoima Airport operational" loading="lazy" className="w-full h-40 object-cover" />
                            <figcaption className="absolute bottom-0 left-0 right-0 bg-background/70 text-xs px-2 py-1">After</figcaption>
                          </figure>
                        </div>
                      </article>
                    </>
                  )}

                  {district.id === "kampala" && (
                    <>
                      {/* Kampala Northern Bypass */}
                      <article className="rounded-lg border border-border bg-card">
                        <div className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">🛣️</span>
                            <h4 className="font-medium">Northern Bypass Upgrade</h4>
                          </div>
                          <Badge variant="outline">Transport</Badge>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-4 pt-0">
                          <figure className="relative rounded-md overflow-hidden">
                            <img src={require("@/assets/achievements/kampala-bypass-before.jpg")} alt="Northern Bypass before" loading="lazy" className="w-full h-40 object-cover" />
                            <figcaption className="absolute bottom-0 left-0 right-0 bg-background/70 text-xs px-2 py-1">Before</figcaption>
                          </figure>
                          <figure className="relative rounded-md overflow-hidden">
                            <img src={require("@/assets/achievements/kampala-bypass-after.jpg")} alt="Northern Bypass completed" loading="lazy" className="w-full h-40 object-cover" />
                            <figcaption className="absolute bottom-0 left-0 right-0 bg-background/70 text-xs px-2 py-1">After</figcaption>
                          </figure>
                        </div>
                      </article>
                      {/* Kampala Entebbe Expressway */}
                      <article className="rounded-lg border border-border bg-card">
                        <div className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">🛣️</span>
                            <h4 className="font-medium">Kampala-Entebbe Expressway</h4>
                          </div>
                          <Badge variant="outline">Transport</Badge>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-4 pt-0">
                          <figure className="relative rounded-md overflow-hidden">
                            <img src={require("@/assets/achievements/kampala-expressway-before.jpg")} alt="Expressway before" loading="lazy" className="w-full h-40 object-cover" />
                            <figcaption className="absolute bottom-0 left-0 right-0 bg-background/70 text-xs px-2 py-1">Before</figcaption>
                          </figure>
                          <figure className="relative rounded-md overflow-hidden">
                            <img src={require("@/assets/achievements/kampala-expressway-after.jpg")} alt="Expressway operational" loading="lazy" className="w-full h-40 object-cover" />
                            <figcaption className="absolute bottom-0 left-0 right-0 bg-background/70 text-xs px-2 py-1">After</figcaption>
                          </figure>
                        </div>
                      </article>
                    </>
                  )}

                  {district.id === "mbarara" && (
                    <>
                      {/* Mbarara Regional Referral Hospital */}
                      <article className="rounded-lg border border-border bg-card">
                        <div className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">🏥</span>
                            <h4 className="font-medium">Regional Referral Hospital Expansion</h4>
                          </div>
                          <Badge variant="outline">Health</Badge>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-4 pt-0">
                          <figure className="relative rounded-md overflow-hidden">
                            <img src={require("@/assets/achievements/mbarara-hospital-before.jpg")} alt="Hospital before expansion" loading="lazy" className="w-full h-40 object-cover" />
                            <figcaption className="absolute bottom-0 left-0 right-0 bg-background/70 text-xs px-2 py-1">Before</figcaption>
                          </figure>
                          <figure className="relative rounded-md overflow-hidden">
                            <img src={require("@/assets/achievements/mbarara-hospital-after.jpg")} alt="Hospital after expansion" loading="lazy" className="w-full h-40 object-cover" />
                            <figcaption className="absolute bottom-0 left-0 right-0 bg-background/70 text-xs px-2 py-1">After</figcaption>
                          </figure>
                        </div>
                      </article>
                    </>
                  )}
                </div>
              </div>
            )}

            <div className="space-y-6">
              {gainsToShow.map(([sector, items]) => {
                const sectorKey = sector as SectorType;
                if (!items || items.length === 0) return null;

                return (
                  <Card key={sector} className="hover-lift">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <span className="text-2xl">{sectorIcons[sectorKey]}</span>
                        <span className="capitalize">{sector}</span>
                        <Badge className={`ml-auto ${sectorColors[sectorKey]}`}>{items.length}</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {items.map((item, index) => (
                          <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-start gap-2 text-sm"
                          >
                            <span className="text-primary mt-1">✓</span>
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}

              {/* Future Projects */}
              {district.futureProjects && district.futureProjects.length > 0 && (
                <Card className="border-primary/20 bg-accent">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <span className="text-2xl">🚀</span>
                      <span>Future Projects (2026-2031)</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {district.futureProjects.map((project, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="text-primary mt-1">→</span>
                          <span>{project}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DistrictPanel;
