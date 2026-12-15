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

export interface Achievement {
  title: string;
  beforeImages: string[];
  afterImages: string[];
  description: string;
  location: string;
  category: string;
  year: string;
  details?: string;
  impact?: string;
  sources?: { label: string; url: string }[];
}

export const achievements: Achievement[] = [
  {
    title: "Hoima International Airport",
    sources: [{ label: "PAU: Kabalega Industrial Park", url: "https://www.pau.go.ug/the-uganda-refinery-project/" }],
    beforeImages: [hoimaAirportBefore],
    afterImages: [hoimaAirportAfter],
    description: "Modern international airport serving the Albertine region, boosting trade and tourism with state-of-the-art facilities.",
    location: "Hoima District",
    category: "transport",
    year: "2023",
    details: "Kabalega International Airport, located in Hoima, is a transformative project supporting Uganda's oil and gas industry in the Albertine region. The airport is part of the Kabalega industrial park infrastructure supporting oil and gas logistics, alongside the planned refinery.",
    impact: "Improved regional access and public facilities. Quantified outcomes should be checked against the implementing agency’s latest reports."
  },
  {
    title: "Hoima Stadium Complex",
    sources: [{ label: "PPDA sports infrastructure inspection, September 2026", url: "https://www.ppda.go.ug/wp-content/uploads/2026/10/Project-inspection-report-on-the-performance-of-the-sports-infrastructure-development-project-under-the-National-Council-of-Sports.pdf" }],
    beforeImages: [hoimaStadiumBefore],
    afterImages: [hoimaStadiumAfter],
    description: "World-class sports facility with 20,000 seating capacity, hosting regional and international sporting events.",
    location: "Hoima City",
    category: "sports",
    year: "2025",
    details: "Built by Turkish construction firm SUMMA at a cost of $129 million, Hoima City Stadium is a state-of-the-art facility completed ahead of schedule for the 2027 Africa Cup of Nations. The complex includes a 20,000-seat main stadium, indoor arena (2,000 capacity), basketball and netball courts, modern changing rooms, VIP lounges, and training facilities.",
    impact: "Improved regional access and public facilities. Quantified outcomes should be checked against the implementing agency’s latest reports."
  },
  {
    title: "Mulago National Referral Hospital",
    beforeImages: [mulagoHospitalBefore],
    afterImages: [mulagoHospitalAfter],
    description: "Expanded and modernized hospital with advanced medical equipment, offering specialized healthcare services.",
    location: "Kampala",
    category: "health",
    year: "2022",
    details: "Mulago provides specialised national referral services. Rehabilitation and new specialist facilities support healthcare in Kampala and referrals from across Uganda.",
    impact: "Improved regional access and public facilities. Quantified outcomes should be checked against the implementing agency’s latest reports."
  },
  {
    title: "Namboole Stadium Renovation",
    beforeImages: [namboleBefore],
    afterImages: [namboleAfter],
    description: "Complete renovation of Uganda's national stadium with upgraded facilities meeting international standards.",
    location: "Kampala",
    category: "sports",
    year: "Renovated"
  },
  {
    title: "Jinja Bridge & Eastern Highways",
    sources: [{ label: "JICA bridge project", url: "https://www.jica.go.jp/oda/project/UD-P4/index.html" }],
    beforeImages: [jinjaBridgeBefore],
    afterImages: [jinjaBridgeAfter],
    description: "New bridge and expanded highway network connecting eastern Uganda, reducing travel time and boosting trade.",
    location: "Jinja City",
    category: "transport",
    year: "2018",
    details: "The Source of the Nile Bridge, funded by Japan through JICA, is a cable-stayed bridge opened in October 2018. The bridge features stunning white pylons and LED lighting that illuminates the night sky. The bridge replaces the aging Nalubaale Bridge built in 1954, providing safer passage across the Victoria Nile and connecting Uganda's eastern region to the rest of the country.",
    impact: "Improved regional access and public facilities. Quantified outcomes should be checked against the implementing agency’s latest reports."
  },
  {
    title: "Kampala-Entebbe Expressway",
    beforeImages: [kampalaExpresswayBefore],
    afterImages: [kampalaExpresswayAfter],
    description: "Four-lane toll expressway connecting Kampala to Entebbe International Airport, reducing journey time to 45 minutes.",
    location: "Kampala-Entebbe",
    category: "transport",
    year: "2018",
    details: "Uganda's first toll road, the 51.4km Kampala-Entebbe Expressway is a modern four-lane highway with multiple interchanges and toll plazas. Operated by Egis Road Operations, the expressway features 24/7 security, emergency services, modern lighting, and electronic toll collection.",
    impact: "Improved regional access and public facilities. Quantified outcomes should be checked against the implementing agency’s latest reports."
  },
  {
    title: "Kampala Northern Bypass",
    beforeImages: [kampalaBypassBefore],
    afterImages: [kampalaBypassAfter],
    description: "A dual-carriageway bypass easing traffic congestion in Kampala, connecting major highways and industrial zones.",
    location: "Kampala Metropolitan",
    category: "transport",
    year: "2021",
    details: "The 22.53km Kampala Northern Bypass is a dual carriageway that forms a semicircle across Kampala's northern suburbs. Built by Portuguese firm Mota Engil with EU and Government of Uganda funding, the bypass connects major highways from Busega to Namboole-Bweyogerere, featuring modern interchanges, lighting, and drainage systems.",
    impact: "Improved regional access and public facilities. Quantified outcomes should be checked against the implementing agency’s latest reports."
  },
  {
    title: "Mbarara Regional Referral Hospital",
    beforeImages: [mbaraHospitalBefore],
    afterImages: [mbaraHospitalAfter],
    description: "Expanded regional hospital with specialized units serving western Uganda with modern healthcare facilities.",
    location: "Mbarara City",
    category: "health",
    year: "2022",
    details: "Mbarara Regional Referral Hospital provides specialist healthcare for western Uganda, with expanded facilities and referral services.",
    impact: "Improved regional access and public facilities. Quantified outcomes should be checked against the implementing agency’s latest reports."
  }
];

