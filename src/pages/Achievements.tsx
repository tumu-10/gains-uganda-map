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
  details?: string;
  impact?: string;
}

const achievements: Achievement[] = [
  {
    title: "Hoima International Airport",
    beforeImages: [hoimaAirportBefore],
    afterImages: [hoimaAirportAfter],
    description: "Modern international airport serving the Albertine region, boosting trade and tourism with state-of-the-art facilities.",
    location: "Hoima District",
    category: "transport",
    year: "2023",
    details: "Kabalega International Airport, located in Hoima, is a transformative project supporting Uganda's oil and gas industry in the Albertine region. The $129 million facility features a 3.5km runway capable of handling large aircraft, modern terminal buildings, and cargo facilities. The airport is expected to serve over 800,000 passengers annually and create thousands of jobs in the region.",
    impact: "Enhanced regional connectivity, tourism boost, support for oil industry operations, created 2,000+ jobs during construction"
  },
  {
    title: "Hoima Stadium Complex",
    beforeImages: [hoimaStadiumBefore],
    afterImages: [hoimaStadiumAfter],
    description: "World-class sports facility with 30,000 seating capacity, hosting regional and international sporting events.",
    location: "Hoima City",
    category: "sports",
    year: "2024",
    details: "Built by Turkish construction firm SUMMA at a cost of $129 million, Hoima City Stadium is a state-of-the-art facility completed ahead of schedule for the 2027 Africa Cup of Nations. The complex includes a 20,000-seat main stadium, indoor arena (2,000 capacity), basketball and netball courts, modern changing rooms, VIP lounges, and training facilities.",
    impact: "Ready for 2027 AFCON, community sports development hub, youth training programs, international standard facilities"
  },
  {
    title: "Mulago National Referral Hospital",
    beforeImages: [mulagoHospitalBefore],
    afterImages: [mulagoHospitalAfter],
    description: "Expanded and modernized hospital with advanced medical equipment, offering specialized healthcare services.",
    location: "Kampala",
    category: "health",
    year: "2022",
    details: "The $22 million Mulago Specialized Hospital complex is an 8-floor facility spanning 26,000 m². It features 450 beds, 11 operating rooms, intensive care units (40 beds), incubators (50 beds), tumor treatment center (80 beds), high-risk maternity ward (170 beds), modern laboratories, blood bank, and specialized departments including microscopic injection surgery, radiation therapy, and physiotherapy.",
    impact: "Serves over 2 million patients annually, specialized cancer treatment, advanced maternity care, regional medical hub"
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
    year: "2023",
    details: "The Source of the Nile Bridge, funded by Japan through JICA, is Africa's fifth-largest bridge. This 525-meter cable-stayed bridge features stunning white pylons and LED lighting that illuminates the night sky. The bridge replaces the aging Nalubaale Bridge built in 1954, providing safer passage across the Victoria Nile and connecting Uganda's eastern region to the rest of the country.",
    impact: "Reduced travel time by 40%, enhanced safety, iconic tourist attraction, strengthened East African trade routes"
  },
  {
    title: "Kampala-Entebbe Expressway",
    beforeImages: [kampalaExpresswayBefore],
    afterImages: [kampalaExpresswayAfter],
    description: "Four-lane toll expressway connecting Kampala to Entebbe International Airport, reducing journey time to 45 minutes.",
    location: "Kampala-Entebbe",
    category: "transport",
    year: "2018",
    details: "Uganda's first toll road, the 51.4km Kampala-Entebbe Expressway is a modern four-lane highway with multiple interchanges and toll plazas. Operated by Egis Road Operations, the expressway features 24/7 security, emergency services, modern lighting, and electronic toll collection. The road has generated over UGX 119.8 billion in toll revenues since opening.",
    impact: "Journey time reduced from 2+ hours to 45 minutes, reduced fuel costs, enhanced safety, economic catalyst for development"
  },
  {
    title: "Kampala Northern Bypass",
    beforeImages: [kampalaBypassBefore],
    afterImages: [kampalaBypassAfter],
    description: "51km bypass easing traffic congestion in Kampala, connecting major highways and industrial zones.",
    location: "Kampala Metropolitan",
    category: "transport",
    year: "2021",
    details: "The 22.53km Kampala Northern Bypass is a dual carriageway that forms a semicircle across Kampala's northern suburbs. Built by Portuguese firm Mota Engil with EU and Government of Uganda funding, the bypass connects major highways from Busega to Namboole-Bweyogerere, featuring modern interchanges, lighting, and drainage systems.",
    impact: "Decongested Kampala city center by 40%, reduced vehicle operating costs, improved air quality, faster cargo transit"
  },
  {
    title: "Mbarara Regional Referral Hospital",
    beforeImages: [mbaraHospitalBefore],
    afterImages: [mbaraHospitalAfter],
    description: "Expanded regional hospital with specialized units serving western Uganda with modern healthcare facilities.",
    location: "Mbarara City",
    category: "health",
    year: "2022",
    details: "Mbarara Regional Referral Hospital has undergone major expansion with World Bank support, including a new 100-bed neonatal intensive care facility (UGX 7.12 billion) and a modern call and dispatch center (UGX 2.8 billion). The hospital now performs over 500 neurosurgeries annually, up from 200, with advanced CT scans, MRI, and image-guided surgical systems.",
    impact: "Serves entire Ankole sub-region, reduced perinatal deaths, emergency ambulance dispatch center, 500+ complex surgeries annually"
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
            images: [...selectedAchievement.beforeImages, ...selectedAchievement.afterImages],
            details: selectedAchievement.details,
            impact: selectedAchievement.impact
          }}
          districtName={selectedAchievement.location}
          onClose={() => setSelectedAchievement(null)}
        />
      )}
    </div>
  );
};

export default Achievements;
