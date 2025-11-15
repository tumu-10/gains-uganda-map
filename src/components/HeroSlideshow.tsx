import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import energyDevelopment from "@/assets/slideshow/energy-development.jpg";
import wildlifeConservation from "@/assets/slideshow/wildlife-conservation.jpg";
import sportsFacilities from "@/assets/slideshow/sports-facilities.jpg";
import urbanDevelopment from "@/assets/slideshow/urban-development.jpg";
import infrastructureRoads from "@/assets/slideshow/infrastructure-roads.jpg";

const slides = [
  { image: energyDevelopment, title: "Energy Development", subtitle: "Powering Uganda's Future" },
  { image: wildlifeConservation, title: "Wildlife Conservation", subtitle: "Protecting Natural Heritage" },
  { image: sportsFacilities, title: "World-Class Sports", subtitle: "Building Champions" },
  { image: urbanDevelopment, title: "Urban Progress", subtitle: "Modern Cities Rising" },
  { image: infrastructureRoads, title: "Infrastructure", subtitle: "Connecting Communities" },
];

const HeroSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
          
          {/* Slide indicator */}
          <div className="absolute bottom-8 right-8 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide ? "w-8 bg-primary" : "w-2 bg-white/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default HeroSlideshow;
