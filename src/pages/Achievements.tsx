import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AchievementDetailModal from "@/components/map/AchievementDetailModal";

// Import images
import hoimaStadiumBefore from "@/assets/achievements/hoima-stadium-before.jpg";
import hoimaStadiumAfter from "@/assets/achievements/hoima-stadium-after.jpg";
import hoimaAirportBefore from "@/assets/achievements/hoima-airport-before.jpg";
import hoimaAirportAfter from "@/assets/achievements/hoima-airport-after.jpg";
import mulagoHospitalBefore from "@/assets/achievements/mulago-hospital-before.jpg";
import mulagoHospitalAfter from "@/assets/achievements/mulago-hospital-after.jpg";
import namboleBefore from "@/assets/achievements/nambole-before.jpg";
import namboleAfter from "@/assets/achievements/nambole-after.jpg";
import jinjaBridgeBefore from "@/assets/achievements/jinja-bridge-before.jpg";
import jinjaBridgeAfter from "@/assets/achievements/jinja-bridge-after.jpg";
import kampalaExpresswayBefore from "@/assets/achievements/kampala-expressway-before.jpg";
import kampalaExpresswayAfter from "@/assets/achievements/kampala-expressway-after.jpg";
import kampalaBypassBefore from "@/assets/achievements/kampala-bypass-before.jpg";
import kampalaBypassAfter from "@/assets/achievements/kampala-bypass-after.jpg";
import mbaraHospitalBefore from "@/assets/achievements/mbarara-hospital-before.jpg";
import mbaraHospitalAfter from "@/assets/achievements/mbarara-hospital-after.jpg";

// President images
import manufacturingImg from "@/assets/president/manufacturing.jpg";
import agricultureImg from "@/assets/president/agriculture.jpg";
import technologyImg from "@/assets/president/technology.jpg";
import scienceImg from "@/assets/president/science.jpg";

interface Achievement {
  title: string;
  beforeImages: string[];
  afterImages: string[];
  description: string;
  location: string;
  category: string;
  year: string;
}

const achievements: Achievement[] = [
  {
    title: "Hoima International Airport",
    beforeImages: [hoimaAirportBefore],
    afterImages: [hoimaAirportAfter],
    description: "Modern international airport serving the Albertine region, boosting trade and tourism with state-of-the-art facilities.",
    location: "Hoima District",
    category: "transport",
    year: "2023"
  },
  {
    title: "Hoima Stadium Complex",
    beforeImages: [hoimaStadiumBefore],
    afterImages: [hoimaStadiumAfter],
    description: "World-class sports facility with 30,000 seating capacity, hosting regional and international sporting events.",
    location: "Hoima City",
    category: "sports",
    year: "2024"
  },
  {
    title: "Mulago National Referral Hospital",
    beforeImages: [mulagoHospitalBefore],
    afterImages: [mulagoHospitalAfter],
    description: "Expanded and modernized hospital with advanced medical equipment, offering specialized healthcare services.",
    location: "Kampala",
    category: "health",
    year: "2022"
  },
  {
    title: "Namboole Stadium Renovation",
    beforeImages: [namboleBefore],
    afterImages: [namboleAfter],
    description: "Complete renovation of Uganda's national stadium with upgraded facilities meeting international standards.",
    location: "Kampala",
    category: "sports",
    year: "2023"
  },
  {
    title: "Jinja Bridge & Eastern Highways",
    beforeImages: [jinjaBridgeBefore],
    afterImages: [jinjaBridgeAfter],
    description: "New bridge and expanded highway network connecting eastern Uganda, reducing travel time and boosting trade.",
    location: "Jinja City",
    category: "transport",
    year: "2023"
  },
  {
    title: "Kampala-Entebbe Expressway",
    beforeImages: [kampalaExpresswayBefore],
    afterImages: [kampalaExpresswayAfter],
    description: "Four-lane toll expressway connecting Kampala to Entebbe International Airport, reducing journey time to 45 minutes.",
    location: "Kampala-Entebbe",
    category: "transport",
    year: "2018"
  },
  {
    title: "Kampala Northern Bypass",
    beforeImages: [kampalaBypassBefore],
    afterImages: [kampalaBypassAfter],
    description: "51km bypass easing traffic congestion in Kampala, connecting major highways and industrial zones.",
    location: "Kampala Metropolitan",
    category: "transport",
    year: "2021"
  },
  {
    title: "Mbarara Regional Referral Hospital",
    beforeImages: [mbaraHospitalBefore],
    afterImages: [mbaraHospitalAfter],
    description: "Expanded regional hospital with specialized units serving western Uganda with modern healthcare facilities.",
    location: "Mbarara City",
    category: "health",
    year: "2022"
  }
];

const presidentialInitiatives = [
  {
    title: "Manufacturing & Industrialization",
    image: manufacturingImg,
    description: "Presidential initiative supporting local manufacturers, creating jobs and boosting Uganda's industrial capacity through tax incentives and infrastructure support.",
    highlights: ["1000+ factories supported", "50,000+ jobs created", "Industrial parks in 5 regions"]
  },
  {
    title: "Agriculture Modernization",
    image: agricultureImg,
    description: "Transforming agriculture through mechanization, improved seeds, and market access programs, ensuring food security and farmer prosperity.",
    highlights: ["500,000 farmers trained", "Modern equipment distributed", "Cooperative societies strengthened"]
  },
  {
    title: "Technology & Innovation",
    image: technologyImg,
    description: "Presidential Science Initiative promoting innovation hubs, supporting tech startups, and building a knowledge-based economy.",
    highlights: ["10 innovation hubs", "Tech parks established", "Youth training programs"]
  },
  {
    title: "Science & Research",
    image: scienceImg,
    description: "Investment in scientific research and development, supporting universities and research institutions to drive innovation.",
    highlights: ["Research grants awarded", "STEM education expansion", "Regional centers of excellence"]
  }
];

const Achievements = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  const filteredAchievements = selectedCategory === "all" 
    ? achievements 
    : achievements.filter(a => a.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary via-primary-glow to-accent py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-secondary mb-4">
            National Achievements
          </h1>
          <p className="text-xl text-secondary/90 max-w-3xl mx-auto">
            Transforming Uganda through infrastructure development and innovative initiatives
          </p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto py-12 px-4">
        <Tabs defaultValue="infrastructure" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-12">
            <TabsTrigger value="infrastructure">Infrastructure</TabsTrigger>
            <TabsTrigger value="initiatives">Presidential Initiatives</TabsTrigger>
          </TabsList>

          <TabsContent value="infrastructure">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 justify-center mb-8">
              {["all", "transport", "health", "sports"].map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  onClick={() => setSelectedCategory(cat)}
                  className="capitalize"
                >
                  {cat === "all" ? "All Projects" : cat}
                </Button>
              ))}
            </div>

            {/* Achievements Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAchievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer group h-full flex flex-col">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={achievement.afterImages[0]}
                        alt={achievement.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-primary text-secondary">
                          {achievement.year}
                        </Badge>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <Badge variant="outline" className="bg-background/90 mb-2">
                          {achievement.location}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 flex-1">
                        {achievement.description}
                      </p>
                      <Button
                        onClick={() => setSelectedAchievement(achievement)}
                        variant="outline"
                        className="w-full"
                      >
                        View Details & Images
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="initiatives">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {presidentialInitiatives.map((initiative, index) => (
                <motion.div
                  key={initiative.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                >
                  <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full">
                    <div className="relative h-80">
                      <img
                        src={initiative.image}
                        alt={initiative.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {initiative.title}
                        </h3>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-muted-foreground mb-4">
                        {initiative.description}
                      </p>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Key Highlights:</h4>
                        <ul className="space-y-1">
                          {initiative.highlights.map((highlight, i) => (
                            <li key={i} className="text-sm flex items-start gap-2">
                              <span className="text-primary mt-0.5">✓</span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Achievement Detail Modal */}
      {selectedAchievement && (
        <AchievementDetailModal
          achievement={{
            title: selectedAchievement.title,
            beforeImage: selectedAchievement.beforeImages[0],
            afterImage: selectedAchievement.afterImages[0],
            description: selectedAchievement.description,
            images: [...selectedAchievement.beforeImages, ...selectedAchievement.afterImages]
          }}
          districtName={selectedAchievement.location}
          onClose={() => setSelectedAchievement(null)}
        />
      )}
    </div>
  );
};

export default Achievements;
