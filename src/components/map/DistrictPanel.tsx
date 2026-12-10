import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, MapPin, Eye } from "lucide-react";
import { District, SectorType } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AchievementDetailModal from "./AchievementDetailModal";

// Import achievement images
import hoimaStadiumBefore from "@/assets/achievements/hoima-stadium-before.jpg";
import hoimaStadiumAfter from "@/assets/achievements/hoima-stadium-after.jpg";
import hoimaAirportBefore from "@/assets/achievements/hoima-airport-before.jpg";
import hoimaAirportAfter from "@/assets/achievements/hoima-airport-after.jpg";
import kampalaBypassBefore from "@/assets/achievements/kampala-bypass-before.jpg";
import kampalaBypassAfter from "@/assets/achievements/kampala-bypass-after.jpg";
import kampalaExpresswayBefore from "@/assets/achievements/kampala-expressway-before.jpg";
import kampalaExpresswayAfter from "@/assets/achievements/kampala-expressway-after.jpg";
import mbaraHospitalBefore from "@/assets/achievements/mbarara-hospital-before.jpg";
import mbaraHospitalAfter from "@/assets/achievements/mbarara-hospital-after.jpg";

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

interface Achievement {
  title: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  futureVision?: string;
}

const districtAchievements: Record<string, Achievement[]> = {
  hoima: [
    {
      title: "Hoima City Stadium",
      beforeImage: hoimaStadiumBefore,
      afterImage: hoimaStadiumAfter,
      description: "Modern sports facility with world-class amenities",
      futureVision: "Continued investment in infrastructure and community development"
    },
    {
      title: "Hoima International Airport",
      beforeImage: hoimaAirportBefore,
      afterImage: hoimaAirportAfter,
      description: "New international airport serving the oil region",
      futureVision: "Continued investment in infrastructure and community development"
    }
  ],
  kampala: [
    {
      title: "Kampala Northern Bypass",
      beforeImage: kampalaBypassBefore,
      afterImage: kampalaBypassAfter,
      description: "50km highway reducing traffic congestion significantly",
      futureVision: "Continued investment in infrastructure and community development"
    },
    {
      title: "Kampala-Entebbe Expressway",
      beforeImage: kampalaExpresswayBefore,
      afterImage: kampalaExpresswayAfter,
      description: "Modern toll expressway connecting capital to airport",
      futureVision: "Continued investment in infrastructure and community development"
    }
  ],
  mbarara: [
    {
      title: "Mbarara Regional Referral Hospital",
      beforeImage: mbaraHospitalBefore,
      afterImage: mbaraHospitalAfter,
      description: "Expanded healthcare facility serving Western Uganda",
      futureVision: "Continued investment in infrastructure and community development"
    }
  ]
};

const DistrictPanel = ({ district, onClose, selectedSector }: DistrictPanelProps) => {
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  
  if (!district) return null;

  const gainsToShow =
    selectedSector === "all"
      ? Object.entries(district.gains)
      : [[selectedSector, district.gains[selectedSector]]];

  const totalGains = Object.values(district.gains).reduce(
    (acc, curr) => acc + curr.length,
    0
  );

  const achievements = districtAchievements[district.id] || [];

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-x-0 bottom-0 top-16 bg-hero/60 backdrop-blur-sm z-40"
      />
      
      {/* Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-x-0 bottom-0 top-16 flex items-center justify-center z-40 pointer-events-none p-3 sm:p-6 overflow-hidden"
      >
        <div role="dialog" aria-modal="true" aria-label={`${district.name} achievements`} className="w-full max-w-[720px] max-h-[calc(100dvh-6rem)] bg-background border border-border shadow-2xl rounded-md overflow-hidden flex flex-col pointer-events-auto" onClick={(e) => e.stopPropagation()}>
        <div className="min-h-0 flex flex-col">
          {/* Header */}
          <div className="bg-primary p-4 sm:p-6 text-primary-foreground shrink-0">
            <div className="flex items-start justify-between mb-4 gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <Badge variant="outline" className="bg-white/20 text-secondary border-white/30 text-xs sm:text-sm">
                    {district.region} Region
                  </Badge>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold line-clamp-2">{district.name}</h2>
              </div>
              <Button
                aria-label="Close district details"
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-secondary hover:bg-white/20 flex-shrink-0 h-8 w-8 sm:h-10 sm:w-10"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>
            <div className="flex items-center gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>{totalGains} Total Achievements</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto min-h-0">
            {/* Featured visual evidence (before → after) */}
            {achievements.length > 0 && (
              <div className="space-y-4 mb-8">
                <h3 className="text-base font-semibold">Featured Visual Evidence</h3>
                <p className="text-sm text-muted-foreground">Recent flagship projects with before/after comparison.</p>
                <div className="grid grid-cols-1 gap-4">
                  {achievements.map((achievement, index) => (
                    <article 
                      key={index} 
                      className="rounded-lg border border-border bg-card hover:border-primary transition-all cursor-pointer group"
                      onClick={() => setSelectedAchievement(achievement)}
                    >
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-medium group-hover:text-primary transition-colors">{achievement.title}</h4>
                          <Button size="sm" variant="ghost" className="h-8 px-2 gap-1">
                            <Eye className="w-4 h-4" />
                            <span className="text-xs">View Details</span>
                          </Button>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{achievement.description}</p>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">Before</p>
                            <img
                              src={achievement.beforeImage}
                              alt={`${achievement.title} before`}
                              className="w-full h-32 object-cover rounded group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">After</p>
                            <img
                              src={achievement.afterImage}
                              alt={`${achievement.title} after`}
                              className="w-full h-32 object-cover rounded group-hover:scale-105 transition-transform"
                            />
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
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
        </div>
      </motion.div>

      {/* Achievement Detail Modal */}
      <AchievementDetailModal 
        achievement={selectedAchievement}
        districtName={district.name}
        onClose={() => setSelectedAchievement(null)}
      />
    </AnimatePresence>
  );
};

export default DistrictPanel;
