import stadiumSigning from "@/assets/media/akii-bua-signing.jpg.asset.json";
import genMk from "@/assets/media/gen-mk.jpg.asset.json";
import coffeeIrrigation from "@/assets/media/coffee-irrigation.jpg.asset.json";
import liraCity from "@/assets/media/lira-city.jpg.asset.json";
import hoimaOilWells from "@/assets/media/hoima-oil-wells.jpg.asset.json";
import pipelineRoute from "@/assets/media/pipeline-route.jpg.asset.json";
import manufacturingImg from "@/assets/president/manufacturing.jpg";
import agricultureImg from "@/assets/president/agriculture.jpg";
import farmImg from "@/assets/president/farm1.jpg";
import technologyImg from "@/assets/president/technology.jpg";
import energyImg from "@/assets/slideshow/energy-development.jpg";

export interface Source {
  label: string;
  url: string;
}

export interface Programme {
  id: string;
  title: string;
  theme: "economy" | "oil" | "governance" | "sports";
  location: string;
  status: string;
  summary: string;
  details: string;
  facts: string[];
  next: string;
  images: { src: string; caption: string }[];
  sources: Source[];
}

/** Prototype content summarised from linked public sources.
 * Backend integration point: replace with a reviewed CMS or API feed. */
export const programmes: Programme[] = [
  {
    id: "pdm",
    title: "Parish Development Model",
    theme: "economy",
    location: "Every parish",
    status: "Running since 2022",
    summary: "Brings government planning and a revolving fund down to the parish, aimed at moving subsistence households into the money economy.",
    details: "PDM uses the parish as the delivery hub for government services. Its seven pillars cover production and marketing, infrastructure, financial inclusion, social services, mindset change, a parish information system, and governance.",
    facts: ["UGX 100 million revolving fund per parish each year", "Seven delivery pillars", "Funds reach organised household enterprise groups through PDM SACCOs"],
    next: "Track loans, enterprise outcomes, and household incomes parish by parish.",
    images: [{ src: agricultureImg, caption: "Household agriculture supported through PDM" }, { src: farmImg, caption: "Commercial farming at community level" }],
    sources: [{ label: "Daily Monitor: what PDM seeks to achieve", url: "https://www.monitor.co.ug/uganda/special-reports/a-sneak-peek-into-what-the-pdm-seeks-to-achieve-3895146" }, { label: "PDM Parish Revolving Fund handbook", url: "https://www.finance.go.ug/sites/default/files/2023-02/PARISH%20REVOLVING%20FUND%20USER%20HANDBOOK.pdf" }],
  },
  {
    id: "agriculture",
    title: "Agro-industrialisation",
    theme: "economy",
    location: "National",
    status: "Priority programme",
    summary: "Links farmers to irrigation, value addition, processing and markets so that harvests become higher-value products.",
    details: "Small-scale irrigation, coffee and dairy value chains, and agro-processing are central to Uganda's push to raise farm incomes and exports.",
    facts: ["Irrigation reduces dependence on rain", "Processing keeps more value in Uganda", "Parish groups connect farmers to finance"],
    next: "Expand irrigation, storage, and processing close to production zones.",
    images: [{ src: coffeeIrrigation.url, caption: "A coffee farmer demonstrates farm irrigation. Photo: Wikimedia Commons, CC BY-SA 4.0" }, { src: agricultureImg, caption: "Modern agricultural production" }],
    sources: [{ label: "NRM Manifesto 2026–2031", url: "https://www.nrm.ug/sites/default/files/2025-09/NRM%20Manifesto%202026-2031.pdf" }],
  },
  {
    id: "industry",
    title: "Industrialisation",
    theme: "economy",
    location: "Industrial parks nationwide",
    status: "Expanding",
    summary: "Industrial parks, local manufacturing, and reliable power aim to create jobs and reduce imports.",
    details: "The focus is on processing Ugandan raw materials, attracting manufacturers to serviced land, and supporting goods made in Uganda.",
    facts: ["Serviced industrial parks", "Value addition to local raw materials", "Manufacturing jobs for young people"],
    next: "Connect more parks to power, water, roads, and skills programmes.",
    images: [{ src: manufacturingImg, caption: "Ugandan manufacturing" }, { src: energyImg, caption: "Power generation that supports industry" }],
    sources: [{ label: "NRM Manifesto 2026–2031", url: "https://www.nrm.ug/sites/default/files/2025-09/NRM%20Manifesto%202026-2031.pdf" }],
  },
  {
    id: "refinery",
    title: "Uganda Oil Refinery",
    theme: "oil",
    location: "Kabaale, Hoima",
    status: "Planned",
    summary: "A planned 60,000 barrels-per-day refinery inside the Kabaale industrial park to process Albertine crude for regional markets.",
    details: "The refinery forms part of Uganda's oil and gas development alongside Kabalega International Airport, the Kingfisher and Tilenga fields, and the export pipeline.",
    facts: ["Planned capacity: 60,000 barrels per day", "Located in Kabaale Industrial Park, Hoima", "Supports fuel security and petrochemical industries"],
    next: "Financing, construction, and links to Hoima's airport and road network.",
    images: [{ src: hoimaOilWells.url, caption: "Oil-field area in Hoima. Photo: Wikimedia Commons, CC BY-SA 4.0" }],
    sources: [{ label: "Petroleum Authority of Uganda", url: "https://www.pau.go.ug/the-uganda-refinery-project/" }],
  },
  {
    id: "eacop",
    title: "East African Crude Oil Pipeline",
    theme: "oil",
    location: "Hoima to Tanga, Tanzania",
    status: "Under construction",
    summary: "A heated export pipeline of about 1,447 km carrying crude from the Albertine region to Tanga port.",
    details: "EACOP links Uganda's oil fields to an Indian Ocean export terminal. Land, local content, and skills programmes are part of the project.",
    facts: ["About 1,447 km long", "Starts in Hoima District", "Exports through Tanga, Tanzania"],
    next: "Completion alongside first oil production in the Albertine region.",
    images: [{ src: pipelineRoute.url, caption: "Planned Uganda–Tanzania pipeline route. Image: Wikimedia Commons, CC BY-SA 4.0" }, { src: hoimaOilWells.url, caption: "Albertine oil region in Hoima" }],
    sources: [{ label: "EACOP project", url: "https://www.eacop.com/faqs/" }],
  },
  {
    id: "anti-corruption",
    title: "Fight against corruption",
    theme: "governance",
    location: "National",
    status: "Ongoing",
    summary: "The State House Anti-Corruption Unit receives public complaints and pursues cases affecting service delivery.",
    details: "Public reporting complements the Inspectorate of Government, the Auditor General, and courts. The app's feedback feature can help citizens report the status of local projects.",
    facts: ["Citizens can report suspected abuse", "Project monitoring improves accountability", "Feedback can flag stalled or poor-quality works"],
    next: "Publish project-level progress so communities can verify delivery.",
    images: [{ src: technologyImg, caption: "Digital tools for public accountability" }],
    sources: [{ label: "State House Uganda", url: "https://statehouse.go.ug/" }],
  },
  {
    id: "akii-bua",
    title: "Akii-Bua Olympic Stadium",
    theme: "sports",
    location: "Lira City",
    status: "85% complete, Oct 2026",
    summary: "A 20,000-seat stadium being prepared for AFCON 2027, named after Olympic champion John Akii-Bua.",
    details: "Built by SAMCO National Construction Company, the complex includes an athletics track, a 2,000-seat indoor arena, a semi-Olympic swimming pool, outdoor courts, training pitches, and parking for 1,000 vehicles.",
    facts: ["20,000-seat main stadium", "Construction began May 2025", "Handover scheduled for January 2027"],
    next: "AFCON 2027 matches and a long-term sports hub for northern Uganda.",
    images: [{ src: stadiumSigning.url, caption: "Official Akii-Bua stadium contract signing, December 2024. Photo: State House Uganda" }, { src: liraCity.url, caption: "Lira City. Photo: Wikimedia Commons, CC BY-SA 3.0" }],
    sources: [{ label: "Daily Monitor progress report", url: "https://www.monitor.co.ug/uganda/sports/soccer/akii-bua-stadium-85-complete-handover-set-for-january-11193314" }, { label: "State House contract signing", url: "https://statehouse.go.ug/government-and-samco-sign-contract-for-construction-of-akii-bua-olympic-stadium/" }],
  },
];

export const genMkProfile = {
  name: "Gen. Muhoozi Kainerugaba",
  role: "Chief of Defence Forces · Chairman, Patriotic League of Uganda",
  image: genMk.url,
  imageCredit: "Photo: Wikimedia Commons, CC BY 4.0",
  summary: "Gen. MK's supporters began the MK Movement in 2022 and relaunched it as the Patriotic League of Uganda in February 2024, presenting it as a non-partisan civic organisation.",
  calls: [
    { title: "Patriotism", text: "The statement identifies good citizenship and national pride as civic aims." },
    { title: "National service", text: "The statement includes national service, unity, peace, and stability." },
    { title: "Fight corruption", text: "Combating corruption and wastage of public resources is a stated aim." },
    { title: "Protect the environment", text: "Protection of the environment and vulnerable people features in the statement." },
  ],
  sources: [{ label: "The Independent: MK Movement becomes PLU", url: "https://www.independent.co.ug/mk-movement-turns-into-national-patriotic-league-of-uganda/" }, { label: "The Kampala Report", url: "https://www.thekampalareport.com/latest/2024020734786/mk-movement-rebrands-to-patriotic-league-of-uganda.html" }],
};
