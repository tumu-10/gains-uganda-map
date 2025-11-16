import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MapPin, Calendar, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Achievement {
  title: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  futureVision?: string;
}

interface AchievementDetailModalProps {
  achievement: Achievement | null;
  districtName: string;
  onClose: () => void;
}

const AchievementDetailModal = ({ achievement, districtName, onClose }: AchievementDetailModalProps) => {
  const [currentView, setCurrentView] = useState<"before" | "after" | "future">("before");

  if (!achievement) return null;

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

  return (
    <Dialog open={!!achievement} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <MapPin className="w-6 h-6 text-primary" />
            {achievement.title}
          </DialogTitle>
          <Badge variant="outline" className="w-fit mt-2">
            {districtName}
          </Badge>
        </DialogHeader>

        <div className="space-y-6">
          {/* Navigation Tabs */}
          <div className="flex items-center justify-center gap-2 border-b pb-4">
            {views.map(({ key, label, icon: Icon }) => (
              <Button
                key={key}
                variant={currentView === key ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentView(key as any)}
                className="gap-2"
              >
                <Icon className="w-4 h-4" />
                {label}
              </Button>
            ))}
          </div>

          {/* Content with Animation */}
          <div className="relative min-h-[400px]">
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
                      <img
                        src={achievement.beforeImage}
                        alt={`${achievement.title} before development`}
                        className="w-full h-[400px] object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-secondary text-secondary-foreground">
                          Before Development
                        </Badge>
                      </div>
                    </div>
                    <div className="bg-muted p-6 rounded-lg">
                      <h4 className="font-semibold mb-2 text-lg">Initial State</h4>
                      <p className="text-muted-foreground">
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
                        className="w-full h-[400px] object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-primary text-primary-foreground">
                          Current State
                        </Badge>
                      </div>
                    </div>
                    <div className="bg-accent p-6 rounded-lg">
                      <h4 className="font-semibold mb-2 text-lg">Transformation Achieved</h4>
                      <p className="text-foreground mb-3">{achievement.description}</p>
                      <ul className="space-y-2 text-sm text-muted-foreground">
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
                        className="w-full h-[400px] object-cover brightness-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-primary-glow text-secondary">
                          Future Vision 2026-2031
                        </Badge>
                      </div>
                    </div>
                    <div className="bg-primary/10 border border-primary/20 p-6 rounded-lg">
                      <h4 className="font-semibold mb-3 text-lg">Continued Development Plans</h4>
                      <ul className="space-y-3">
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
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 pointer-events-none">
              <Button
                variant="outline"
                size="icon"
                onClick={prevView}
                className="pointer-events-auto bg-background/95 hover:bg-accent"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={nextView}
                className="pointer-events-auto bg-background/95 hover:bg-accent"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center gap-2">
            {views.map(({ key }) => (
              <button
                key={key}
                onClick={() => setCurrentView(key as any)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentView === key ? "w-8 bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AchievementDetailModal;
