import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MapPin, Calendar, TrendingUp, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Achievement {
  title: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  futureVision?: string;
  images?: string[]; // Array of all images for slideshow
  details?: string;
  impact?: string;
}

interface AchievementDetailModalProps {
  achievement: Achievement | null;
  districtName: string;
  onClose: () => void;
}

const AchievementDetailModal = ({ achievement, districtName, onClose }: AchievementDetailModalProps) => {
  const [currentView, setCurrentView] = useState<"before" | "after" | "future">("before");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!achievement) return null;

  const hasMultipleImages = achievement.images && achievement.images.length > 0;
  const displayImages = hasMultipleImages ? achievement.images! : [achievement.beforeImage, achievement.afterImage];

  const views = [
    { key: "before", label: "Before", icon: Calendar },
    { key: "after", label: "Current", icon: TrendingUp },
    { key: "future", label: "Future Vision", icon: MapPin },
  ];

  const currentIndex = views.findIndex(v => v.key === currentView);

  const nextView = () => {
    const nextIndex = (currentIndex + 1) % views.length;
    setCurrentView(views[nextIndex].key as any);
  };

  const prevView = () => {
    const prevIndex = (currentIndex - 1 + views.length) % views.length;
    setCurrentView(views[prevIndex].key as any);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % displayImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);
  };

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[95vw] sm:w-[90vw] md:w-[85vw] lg:w-[800px] max-h-[90vh] sm:max-h-[85vh] bg-background border border-border shadow-2xl rounded-xl z-51 overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="bg-primary p-4 sm:p-6 text-secondary flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <Badge variant="outline" className="bg-white/20 text-secondary border-white/30 text-xs sm:text-sm">
                {districtName}
              </Badge>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold line-clamp-2">{achievement.title}</h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-secondary hover:bg-white/20 flex-shrink-0"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <div className="space-y-6">
          {/* Navigation Tabs */}
          <div className="flex items-center justify-center gap-2 border-b pb-4 overflow-x-auto">
            {views.map(({ key, label, icon: Icon }) => (
              <Button
                key={key}
                variant={currentView === key ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentView(key as any)}
                className="gap-1 sm:gap-2 text-xs sm:text-sm whitespace-nowrap"
              >
                <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">{label.split(" ")[0]}</span>
              </Button>
            ))}
          </div>

          {/* Content with Animation */}
          <div className="relative min-h-[300px] sm:min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentView}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {currentView === "before" && (
                  <div className="space-y-4">
                    <div className="relative rounded-lg overflow-hidden border-2 border-muted">
                      {hasMultipleImages ? (
                        <>
                          <img
                            src={displayImages[currentImageIndex]}
                            alt={`${achievement.title} view ${currentImageIndex + 1}`}
                            className="w-full h-[250px] sm:h-[400px] object-cover"
                          />
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                            <Badge className="bg-secondary text-secondary-foreground">
                              Image {currentImageIndex + 1} of {displayImages.length}
                            </Badge>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={prevImage}
                                className="h-8 w-8 p-0"
                              >
                                ←
                              </Button>
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={nextImage}
                                className="h-8 w-8 p-0"
                              >
                                →
                              </Button>
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <img
                            src={achievement.beforeImage}
                            alt={`${achievement.title} before development`}
                            className="w-full h-[250px] sm:h-[400px] object-cover"
                          />
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-secondary text-secondary-foreground">
                              Before Development
                            </Badge>
                          </div>
                        </>
                      )}
                    </div>
                    <div className="bg-muted p-4 sm:p-6 rounded-lg">
                      <h4 className="font-semibold mb-2 text-base sm:text-lg">Initial State</h4>
                      <p className="text-muted-foreground text-sm sm:text-base">
                        This shows the state of {achievement.title} before the government initiatives began.
                        The transformation showcases the commitment to national development and infrastructure improvement.
                      </p>
                    </div>
                  </div>
                )}

                {currentView === "after" && (
                  <div className="space-y-4">
                    <div className="relative rounded-lg overflow-hidden border-2 border-primary">
                      <img
                        src={achievement.afterImage}
                        alt={`${achievement.title} after development`}
                        className="w-full h-[250px] sm:h-[400px] object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-primary text-primary-foreground">
                          Current State
                        </Badge>
                      </div>
                    </div>
                    <div className="bg-accent p-4 sm:p-6 rounded-lg space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-base sm:text-lg">Transformation Achieved</h4>
                        <p className="text-foreground text-sm sm:text-base leading-relaxed">{achievement.description}</p>
                      </div>
                      
                      {achievement.details && (
                        <div className="pt-3 border-t border-border/50">
                          <h4 className="font-semibold text-sm mb-2">Project Details</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{achievement.details}</p>
                        </div>
                      )}
                      
                      {achievement.impact && (
                        <div className="pt-3 border-t border-border/50">
                          <h4 className="font-semibold text-sm mb-2">Impact & Benefits</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{achievement.impact}</p>
                        </div>
                      )}
                      
                      <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground pt-3 border-t border-border/50">
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">✓</span>
                          <span>World-class infrastructure and facilities</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">✓</span>
                          <span>Enhanced service delivery for citizens</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">✓</span>
                          <span>Improved economic opportunities for the region</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                {currentView === "future" && (
                  <div className="space-y-4">
                    <div className="relative rounded-lg overflow-hidden border-2 border-primary-glow">
                      <img
                        src={achievement.afterImage}
                        alt={`${achievement.title} future vision`}
                        className="w-full h-[250px] sm:h-[400px] object-cover brightness-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-primary-glow text-secondary text-xs sm:text-sm">
                          Future Vision 2026-2031
                        </Badge>
                      </div>
                    </div>
                    <div className="bg-primary/10 border border-primary/20 p-4 sm:p-6 rounded-lg">
                      <h4 className="font-semibold mb-3 text-base sm:text-lg">Continued Development Plans</h4>
                      <ul className="space-y-3 text-xs sm:text-sm">
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">→</span>
                          <span className="text-foreground">Expansion and modernization of existing facilities</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">→</span>
                          <span className="text-foreground">Integration with national development networks</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">→</span>
                          <span className="text-foreground">Sustainable maintenance and upgrade programs</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">→</span>
                          <span className="text-foreground">Community capacity building and skills development</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 sm:px-4 pointer-events-none">
              <Button
                variant="outline"
                size="icon"
                onClick={prevView}
                className="pointer-events-auto bg-background/95 hover:bg-accent h-8 w-8 sm:h-10 sm:w-10"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={nextView}
                className="pointer-events-auto bg-background/95 hover:bg-accent h-8 w-8 sm:h-10 sm:w-10"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2 px-4">
            {views.map(({ key }) => (
              <button
                key={key}
                onClick={() => setCurrentView(key as any)}
                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all ${
                  currentView === key ? "w-6 sm:w-8 bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AchievementDetailModal;
