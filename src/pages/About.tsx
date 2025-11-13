import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Users, TrendingUp, MapPin, Shield } from "lucide-react";
import developmentBg from "@/assets/development-bg.jpg";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To present verifiable evidence of Uganda's development achievements, countering misinformation with facts and transparency.",
    },
    {
      icon: Eye,
      title: "Transparency",
      description:
        "We provide clear, accessible information about government projects and their impact on communities across Uganda.",
    },
    {
      icon: Users,
      title: "Community Engagement",
      description:
        "Citizens can verify and provide feedback on achievements in their districts, ensuring data accuracy.",
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description:
        "Monitor development across sectors including infrastructure, health, education, and more.",
    },
  ];

  const objectives = [
    "Present real evidence of development gains across all districts",
    "Counter disinformation with verified, factual information",
    "Enable citizens to explore achievements in their localities",
    "Provide satellite imagery comparisons where applicable",
    "Foster transparent communication about national progress",
    "Collect community feedback for data accuracy",
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${developmentBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-secondary/60 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              About Protecting the Gains
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              An evidence-based platform showcasing Uganda's development achievements
              and fostering transparent governance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 container mx-auto px-4">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="shadow-lg">
            <CardContent className="pt-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-secondary mb-4">Our Initiative</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                    Protecting the Gains is a comprehensive digital platform that aims to engage
                    Ugandans, especially young people, by presenting real, verifiable evidence
                    of development achievements across the country.
                  </p>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Through an interactive map and detailed district-level data, we showcase
                    progress in transport, health, education, water, security, sports, and
                    trade sectors—helping citizens understand the tangible improvements in
                    their communities.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-secondary mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Guiding principles that drive our mission to provide transparent, accurate
              information about Uganda's development.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover-lift">
                  <CardContent className="pt-6">
                    <value.icon className="w-12 h-12 text-primary mb-4" />
                    <h3 className="text-xl font-semibold text-secondary mb-3">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="py-16 container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="shadow-lg">
              <CardContent className="pt-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-secondary mb-6">
                      Key Objectives
                    </h2>
                    <ul className="space-y-3">
                      {objectives.map((objective, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <span className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-secondary mt-0.5">
                            {index + 1}
                          </span>
                          <span className="text-muted-foreground">{objective}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-secondary">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Explore the Map</h3>
                <p className="text-secondary-foreground/80">
                  Click on any district to view detailed achievements across all sectors.
                </p>
              </div>
              <div>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-secondary">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Filter by Sector</h3>
                <p className="text-secondary-foreground/80">
                  Focus on specific areas like health, education, or infrastructure.
                </p>
              </div>
              <div>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-secondary">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Provide Feedback</h3>
                <p className="text-secondary-foreground/80">
                  Verify achievements and share updates from your community.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Future Vision */}
      <section className="py-16 container mx-auto px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-secondary mb-6">Looking Ahead</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Our platform will continue to evolve with satellite imagery comparisons,
            mobile app integration, and expanded data from government ministries,
            departments, and agencies. Together, we're building a more transparent
            and informed Uganda.
          </p>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
