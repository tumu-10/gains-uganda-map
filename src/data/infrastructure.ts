import hoimaStadiumBefore from "@/assets/achievements/hoima-stadium-before.jpg";
import hoimaStadiumAfter from "@/assets/achievements/hoima-stadium-after.jpg";
import hoimaAirportFacilities from "@/assets/achievements/hoima-airport-after.jpg";
import kabalegaFirstFlight from "@/assets/media/kabalega-first-flight.jpeg.asset.json";
import karumaStation from "@/assets/media/karuma-station.jpg.asset.json";
import isimbaAerial from "@/assets/media/isimba-aerial.jpg.asset.json";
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
import mbararaHospitalBefore from "@/assets/achievements/mbarara-hospital-before.jpg";
import mbararaHospitalAfter from "@/assets/achievements/mbarara-hospital-after.jpg";
import nalubaaleStation from "@/assets/achievements/dam.jpg";
import bujagaliStation from "@/assets/achievements/dam2.jpg";

export interface Achievement {
  title: string;
  beforeImages: string[];
  afterImages: string[];
  beforeCaptions?: string[];
  afterCaptions?: string[];
  description: string;
  location: string;
  category: string;
  year: string;
  details?: string;
  impact?: string;
  facts?: string[];
  futureVision?: string;
  sources?: { label: string; url: string }[];
}

/** Public project summaries with linked sources. Backend integration point: replace with a reviewed CMS feed. */
export const achievements: Achievement[] = [
  {
    title: "Kabalega International Airport",
    sources: [
      { label: "Ministry of Works: first passenger aircraft, September 2026", url: "https://works.go.ug/kabalega-international-airport-receives-first-passenger-aircraft/" },
      { label: "Ministry of Works: passenger terminal contract, October 2026", url: "https://works.go.ug/government-signs-ugx-232-billion-contract-for-kabalega-international-airport-passenger-terminal/" },
    ],
    beforeImages: [hoimaAirportFacilities],
    afterImages: [kabalegaFirstFlight.url],
    beforeCaptions: ["Kabalega airport runway and cargo facilities"],
    afterCaptions: ["Officials at the first passenger aircraft arrival, September 2026 · Ministry of Works and Transport"],
    description: "The Hoima airport received its first passenger flights in September 2026 as operational testing continued and work moved toward a larger passenger terminal.",
    location: "Hoima District",
    category: "transport",
    year: "First passenger flights · 2026",
    details: "The airport's first phase includes a 3.5 km runway, taxiway, apron, cargo terminal, fire station, navigation systems and a smaller passenger facility. The Ministry of Works reported that the runway and major airside facilities were ready, while full operationalisation and the larger terminal remained in progress.",
    impact: "The airport was developed to support Albertine oil and gas logistics, with passenger services intended to widen regional access for trade, tourism and public travel.",
    facts: ["3.5 km runway", "First passenger aircraft received in September 2026", "A larger passenger terminal is under construction"],
    futureVision: "Complete the larger passenger terminal and the remaining equipment, procedures and operational work needed for full service.",
  },
  {
    title: "Hoima Stadium Complex",
    sources: [{ label: "PPDA sports infrastructure inspection, September 2026", url: "https://www.ppda.go.ug/wp-content/uploads/2026/10/Project-inspection-report-on-the-performance-of-the-sports-infrastructure-development-project-under-the-National-Council-of-Sports.pdf" }],
    beforeImages: [hoimaStadiumBefore],
    afterImages: [hoimaStadiumAfter],
    beforeCaptions: ["Hoima City Stadium during construction"],
    afterCaptions: ["Hoima City Stadium at night"],
    description: "A 20,000-seat stadium complex built for regional and international sport, including Uganda's preparations for AFCON 2027.",
    location: "Hoima City",
    category: "sports",
    year: "2025",
    details: "Built by Turkish construction firm SUMMA, the complex includes a 20,000-seat main stadium, an indoor arena, outdoor courts, modern changing rooms, hospitality areas and training facilities.",
    impact: "The complex creates a major sports venue for western Uganda and supports the country's AFCON 2027 hosting preparations.",
  },
  {
    title: "Mulago National Referral Hospital",
    beforeImages: [mulagoHospitalBefore],
    afterImages: [mulagoHospitalAfter],
    beforeCaptions: ["A hospital reception area before the project"],
    afterCaptions: ["Mulago specialised hospital facilities"],
    description: "Expanded and modernised facilities supporting specialised healthcare at Uganda's national referral hospital.",
    location: "Kampala",
    category: "health",
    year: "2022",
    details: "Mulago provides specialised national referral services. Rehabilitation and new specialist facilities support healthcare in Kampala and referrals from across Uganda.",
    impact: "The expanded facilities support specialist care, medical training and referral services for patients from across Uganda.",
  },
  {
    title: "Namboole Stadium Renovation",
    beforeImages: [namboleBefore],
    afterImages: [namboleAfter],
    beforeCaptions: ["Athletics at Namboole before renovation"],
    afterCaptions: ["The renovated Mandela National Stadium, Namboole"],
    description: "Renovation of Uganda's national stadium with upgraded playing and spectator facilities.",
    location: "Kampala",
    category: "sports",
    year: "Renovated",
  },
  {
    title: "Jinja Bridge & Eastern Highways",
    sources: [{ label: "JICA bridge project", url: "https://www.jica.go.jp/oda/project/UD-P4/index.html" }],
    beforeImages: [jinjaBridgeBefore],
    afterImages: [jinjaBridgeAfter],
    beforeCaptions: ["The Victoria Nile crossing before the new bridge"],
    afterCaptions: ["Source of the Nile Bridge at night"],
    description: "The Source of the Nile Bridge improves the crossing at Jinja and strengthens the transport connection to eastern Uganda.",
    location: "Jinja City",
    category: "transport",
    year: "2018",
    details: "The Source of the Nile Bridge, funded by Japan through JICA, is a cable-stayed bridge opened in October 2018. It provides a modern crossing of the Victoria Nile alongside the older Nalubaale crossing.",
    impact: "The bridge supports safer journeys, regional trade and movement between central and eastern Uganda.",
  },
  {
    title: "Kampala-Entebbe Expressway",
    beforeImages: [kampalaExpresswayBefore],
    afterImages: [kampalaExpresswayAfter],
    beforeCaptions: ["Kampala's growing urban road network before the expressway"],
    afterCaptions: ["Kampala–Entebbe Expressway"],
    description: "A four-lane toll expressway connecting the Kampala area with Entebbe International Airport.",
    location: "Kampala-Entebbe",
    category: "transport",
    year: "2018",
    details: "Uganda's first toll road, the 51.4 km Kampala-Entebbe Expressway, is a modern four-lane highway with interchanges, toll plazas, lighting and electronic toll collection.",
    impact: "The expressway provides a direct airport connection and an alternative to the older Kampala–Entebbe road corridor.",
  },
  {
    title: "Kampala Northern Bypass",
    beforeImages: [kampalaBypassBefore],
    afterImages: [kampalaBypassAfter],
    beforeCaptions: ["A Kampala neighbourhood before the bypass upgrade"],
    afterCaptions: ["Kampala Northern Bypass dual carriageway"],
    description: "A dual-carriageway bypass linking major highways and providing an alternative route around central Kampala.",
    location: "Kampala Metropolitan",
    category: "transport",
    year: "2021",
    details: "The 22.53 km Kampala Northern Bypass forms a semicircle across Kampala's northern suburbs. Its expansion created a dual carriageway with interchanges, lighting and drainage improvements.",
    impact: "The bypass helps separate through-traffic from local journeys and connects several major radial routes.",
  },
  {
    title: "Mbarara Regional Referral Hospital",
    beforeImages: [mbararaHospitalBefore],
    afterImages: [mbararaHospitalAfter],
    beforeCaptions: ["Regional healthcare before the facility expansion"],
    afterCaptions: ["Mbarara hospital's specialised neonatal facilities"],
    description: "Expanded regional hospital facilities supporting specialist healthcare in western Uganda.",
    location: "Mbarara City",
    category: "health",
    year: "2022",
    details: "Mbarara Regional Referral Hospital provides specialist healthcare for western Uganda, with expanded facilities and referral services.",
    impact: "The hospital supports specialist referrals and training for communities across the western region.",
  },
  {
    title: "Karuma Hydropower Station",
    beforeImages: [karumaStation.url],
    afterImages: [karumaStation.url],
    beforeCaptions: ["Karuma's underground powerhouse · UEGCL"],
    afterCaptions: ["Karuma's underground powerhouse · UEGCL"],
    description: "Uganda's 600 MW hydropower station entered commercial operation in 2024 and was commissioned in September 2024.",
    location: "Kiryandongo District",
    category: "energy",
    year: "Operational · 2024",
    details: "Karuma uses six 100 MW Francis turbine-generator units in an underground powerhouse on the Victoria Nile. UEGCL lists commercial operation from 12 June 2024 and official commissioning on 26 September 2024.",
    impact: "The station adds large-scale generation capacity and connects to major transmission lines serving Uganda's electricity grid.",
    facts: ["600 MW installed capacity", "Six 100 MW turbine-generator units", "Commercial operations began in June 2024"],
    futureVision: "Maintain reliable generation and the transmission network that carries power from Karuma to demand centres.",
    sources: [
      { label: "UEGCL Karuma station profile", url: "https://uegcl.com/karuma-hydropower-station/" },
      { label: "UEGCL commissioning report", url: "https://uegcl.com/president-museveni-commissions-karuma-hydro-power-plant/" },
    ],
  },
  {
    title: "Isimba Hydropower Station",
    beforeImages: [isimbaAerial.url],
    afterImages: [isimbaAerial.url],
    beforeCaptions: ["Aerial view of Isimba Hydropower Station · UEGCL"],
    afterCaptions: ["Aerial view of Isimba Hydropower Station · UEGCL"],
    description: "The 183.2 MW station on the Victoria Nile began commercial operations in March 2019.",
    location: "Kayunga–Kamuli",
    category: "energy",
    year: "Operational · 2019",
    details: "Isimba uses four 45.8 MW Kaplan turbine-generator units. UEGCL also records community projects and the Isimba public bridge alongside the power development.",
    impact: "The station supplies electricity to the national grid, while its public bridge improved movement between Kayunga and Kamuli.",
    facts: ["183.2 MW installed capacity", "Four 45.8 MW turbine-generator units", "Commercial operations began in March 2019"],
    futureVision: "Sustain plant reliability, river safety and the community infrastructure associated with the project.",
    sources: [
      { label: "UEGCL Isimba station profile", url: "https://uegcl.com/isimba-hydropower-station/" },
      { label: "Electricity Regulatory Authority commissioning report", url: "https://www.era.go.ug/isimba-hydropower-plant-commissioned/" },
    ],
  },
  {
    title: "Nalubaale & Kiira Power Stations",
    beforeImages: [nalubaaleStation],
    afterImages: [nalubaaleStation],
    beforeCaptions: ["Nalubaale Hydropower Station at Jinja"],
    afterCaptions: ["Nalubaale Hydropower Station at Jinja"],
    description: "The 380 MW Nalubaale and Kiira complex remains a core part of Uganda's hydropower system.",
    location: "Jinja",
    category: "energy",
    year: "UEGCL operations · 2023",
    details: "Operations and maintenance returned to UEGCL at the end of Eskom Uganda's 20-year concession in March 2023.",
    impact: "The stations continue to provide generation capacity from the Victoria Nile at Jinja.",
    facts: ["380 MW combined capacity", "Two stations on the Victoria Nile", "UEGCL took over operations in 2023"],
    futureVision: "Continue maintenance and modernisation to sustain reliable generation at the Jinja complex.",
    sources: [{ label: "UEGCL Nalubaale–Kiira handover", url: "https://uegcl.com/eskom-uganda-hands-nalubaale-and-kiira-power-stations-back-to-uganda-electricity-generation-company-ltd-uegcl-after-a-20-year-concession/" }],
  },
  {
    title: "Bujagali Hydropower Plant",
    beforeImages: [bujagaliStation],
    afterImages: [bujagaliStation],
    beforeCaptions: ["Bujagali Hydropower Plant on the Victoria Nile"],
    afterCaptions: ["Bujagali Hydropower Plant on the Victoria Nile"],
    description: "The 250 MW Bujagali plant near Jinja has supplied the national grid since its 2012 commissioning.",
    location: "Jinja",
    category: "energy",
    year: "Operational · 2012",
    details: "Bujagali Energy Limited owns and operates the plant on the Victoria Nile about 8 km north of Jinja City under a 30-year concession.",
    impact: "When commissioned, the plant substantially expanded Uganda's available generation and reduced electricity supply shortages.",
    facts: ["250 MW plant capacity", "Commissioned in 2012", "Located about 8 km north of Jinja City"],
    futureVision: "Continue reliable operation and maintenance throughout the remaining concession period.",
    sources: [{ label: "Bujagali Energy project facts", url: "https://www.bujagali-energy.com/bujagali-energy-project/" }, { label: "Bujagali Energy fact sheet", url: "https://www.bujagali-energy.com/wp-content/uploads/2022/03/FACTSHEET-ABOUT-BEL.pdf" }],
  },
];
