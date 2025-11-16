import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, TrendingUp, Users, Award, ArrowRight, Map as MapIcon } from "lucide-react";
import HeroSlideshow from "@/components/HeroSlideshow";

const Home = () => {
  const [currentText, setCurrentText] = useState(0);
  const heroTexts = ["Visualized", "Protecting the Gains"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % heroTexts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  const stats = [
    { icon: MapPin, label: "Districts", value: "10+", color: "text-primary" },
    { icon: TrendingUp, label: "Projects", value: "500+", color: "text-primary" },
    { icon: Users, label: "Lives Impacted", value: "1M+", color: "text-primary" },
    { icon: Award, label: "Sectors", value: "7", color: "text-primary" },
  ];

  const sectors = [
    { name: "Transport", description: "Roads, highways, and infrastructure", icon: "🛣️" },
    { name: "Health", description: "Hospitals, clinics, and health centers", icon: "🏥" },
    { name: "Education", description: "Schools, universities, and training", icon: "🎓" },
    { name: "Water", description: "Safe water sources and sanitation", icon: "💧" },
    { name: "Security", description: "Police stations and safety", icon: "🛡️" },
    { name: "Sports", description: "Stadiums and sports facilities", icon: "⚽" },
    { name: "Trade", description: "Markets and economic development", icon: "🏪" },
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-start overflow-hidden">
        <HeroSlideshow />

        <div className="relative z-10 container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <motion.h1
              className="text-6xl md:text-8xl font-black mb-6 leading-tight"
              style={{ color: "#4A3C2B" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, type: "spring", stiffness: 50 }}
            >
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Uganda's
              </motion.span>
              {" "}
              <br />
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                Progress,
              </motion.span>
              {" "}
              <br />
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentText}
                  className="text-gradient inline-block"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
                >
                  {heroTexts[currentText]}
                </motion.span>
              </AnimatePresence>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl mb-8 max-w-2xl leading-relaxed"
              style={{ color: "#6B5A46" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              Discover the real evidence of Uganda's progress. Explore tangible achievements in
              infrastructure, health, education, and more, district by district.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" className="text-lg" asChild>
                  <Link to="/map">
                    <MapIcon className="w-5 h-5 mr-2" />
                    Explore the Map
                  </Link>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" variant="outline" className="text-lg" asChild>
                  <Link to="/about">
                    Learn More
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-6 h-10 border-2 border-muted-foreground/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-muted-foreground/50 rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center hover-lift">
                  <CardContent className="pt-6">
                    <stat.icon className={`w-10 h-10 mx-auto mb-3 ${stat.color}`} />
                    <h3 className="text-3xl font-bold text-secondary mb-1">{stat.value}</h3>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
              Evidence-Based Development
            </h2>
            <p className="text-lg text-muted-foreground">
              Our interactive platform showcases real, verifiable achievements across Uganda.
              Click on any district to see specific projects, infrastructure, and improvements
              in transport, health, education, water, security, sports, and trade sectors.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.slice(0, 4).map((sector, index) => (
              <motion.div
                key={sector.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover-lift h-full">
                  <CardContent className="pt-6">
                    <div className="text-4xl mb-3">{sector.icon}</div>
                    <h3 className="text-xl font-semibold text-secondary mb-2">{sector.name}</h3>
                    <p className="text-sm text-muted-foreground">{sector.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 max-w-4xl mx-auto">
            {sectors.slice(4).map((sector, index) => (
              <motion.div
                key={sector.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover-lift h-full">
                  <CardContent className="pt-6">
                    <div className="text-4xl mb-3">{sector.icon}</div>
                    <h3 className="text-xl font-semibold text-secondary mb-2">{sector.name}</h3>
                    <p className="text-sm text-muted-foreground">{sector.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Explore the Gains?
            </h2>
            <p className="text-xl text-secondary-foreground/80 mb-8 max-w-2xl mx-auto">
              Interact with our comprehensive map to discover achievements in every corner of Uganda.
            </p>
            <Button size="lg" variant="default" className="text-lg" asChild>
              <Link to="/map">
                <MapIcon className="w-5 h-5 mr-2" />
                Launch Interactive Map
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
