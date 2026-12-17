import type { SectorType } from "@/types";
import kampalaCity from "@/assets/achievements/Kam.jpg";
import hoimaAirport from "@/assets/achievements/hoima-airport-after.jpg";
import jinjaBridge from "@/assets/achievements/jinja-bridge-after.jpg";
import fortPortal from "@/assets/achievements/fort1.jpg";
import hoimaStadium from "@/assets/achievements/hoima-stadium-after.jpg";
import mulagoHospital from "@/assets/achievements/mulago-hospital-after.jpg";
import liraCity from "@/assets/media/lira-city.jpg.asset.json";
import mbararaCity from "@/assets/media/mbarara-city.jpg.asset.json";
import guluCity from "@/assets/media/gulu-city.jpg.asset.json";
import mbaleRoad from "@/assets/media/mbale-road.jpg.asset.json";
import masakaTown from "@/assets/media/masaka-town.jpg.asset.json";
import aruaTown from "@/assets/media/arua-town.jpg.asset.json";
import waterBorehole from "@/assets/media/water-borehole.jpg.asset.json";
import educationComputers from "@/assets/media/education-computers.jpg.asset.json";
import owinoMarket from "@/assets/media/owino-market.jpg.asset.json";
import kampalaPolice from "@/assets/media/kampala-police.jpg.asset.json";
import coffeeIrrigation from "@/assets/media/coffee-irrigation.jpg.asset.json";
import pipelineRoute from "@/assets/media/pipeline-route.jpg.asset.json";
import karumaStation from "@/assets/media/karuma-station.jpg.asset.json";

export interface VisualRecord {
  image: string;
  caption: string;
  source?: { label: string; url: string };
}

export const districtVisuals: Record<string, VisualRecord> = {
  kampala: { image: kampalaCity, caption: "Kampala city at night" },
  mbarara: {
    image: mbararaCity.url,
    caption: "High Street, Mbarara · Wikimedia Commons",
    source: { label: "Photograph source", url: "https://commons.wikimedia.org/wiki/File:Mbarara_at_Sundown.jpg" },
  },
  gulu: {
    image: guluCity.url,
    caption: "Gulu City skyline · Wikimedia Commons",
    source: { label: "Photograph source", url: "https://commons.wikimedia.org/wiki/File:Gulu_Town_Skyline_01.jpg" },
  },
  mbale: {
    image: mbaleRoad.url,
    caption: "Mbale–Tirinyi highway · Emma Oruk / Wikimedia Commons",
    source: { label: "Photograph source", url: "https://commons.wikimedia.org/wiki/File:Blue_Sky_with_White_Clouds_over_the_Mbale_Tirinyi_highway_in_Eastern_Uganda.jpg" },
  },
  hoima: {
    image: hoimaAirport,
    caption: "Kabalega International Airport, Hoima · Ministry of Works and Transport",
    source: { label: "Airport project", url: "https://works.go.ug/kabalega-international-airport-receives-first-passenger-aircraft/" },
  },
  jinja: {
    image: jinjaBridge,
    caption: "Source of the Nile Bridge, Jinja",
    source: { label: "JICA project", url: "https://www.jica.go.jp/oda/project/UD-P4/index.html" },
  },
  "fort-portal": { image: fortPortal, caption: "Fort Portal city offices" },
  lira: {
    image: liraCity.url,
    caption: "Lira City · Wikimedia Commons",
    source: { label: "Photograph source", url: "https://commons.wikimedia.org/wiki/Category:Lira,_Uganda" },
  },
  masaka: {
    image: masakaTown.url,
    caption: "Masaka town · Wikimedia Commons",
    source: { label: "Photograph source", url: "https://commons.wikimedia.org/wiki/File:Wikipedia_masaka_town.jpg" },
  },
  arua: {
    image: aruaTown.url,
    caption: "Arua Town · Sandra Aceng / Wikimedia Commons",
    source: { label: "Photograph source", url: "https://commons.wikimedia.org/wiki/File:Tuk_Tuk_driver_in_Arua_Town.jpg" },
  },
};

/** Sector photographs are illustrative, not evidence for the prototype totals beside them. */
export const sectorVisuals: Record<SectorType, VisualRecord> = {
  transport: {
    image: jinjaBridge,
    caption: "Transport photograph: Source of the Nile Bridge",
    source: { label: "JICA project", url: "https://www.jica.go.jp/oda/project/UD-P4/index.html" },
  },
  health: { image: mulagoHospital, caption: "Health photograph: Mulago National Referral Hospital" },
  education: {
    image: educationComputers.url,
    caption: "Education photograph: Computers for Schools Uganda · Wikimedia Commons",
    source: { label: "Photograph source", url: "https://commons.wikimedia.org/wiki/File:Computers_for_Schools_Uganda_(5348564533).jpg" },
  },
  water: {
    image: waterBorehole.url,
    caption: "Water photograph: a borehole in Uganda · Wikimedia Commons",
    source: { label: "Photograph source", url: "https://commons.wikimedia.org/wiki/File:A_girl_pumping_a_borehole.jpg" },
  },
  security: {
    image: kampalaPolice.url,
    caption: "Security photograph: Uganda Police in Kampala · Wikimedia Commons",
    source: { label: "Photograph source", url: "https://commons.wikimedia.org/wiki/File:Police_Cruise_through_Downtown_Kampala_-_Uganda.jpg" },
  },
  sports: { image: hoimaStadium, caption: "Sports photograph: Hoima City Stadium" },
  trade: {
    image: owinoMarket.url,
    caption: "Trade photograph: Owino Market, Kampala · Alvinategyeka / Wikimedia Commons",
    source: { label: "Photograph source", url: "https://commons.wikimedia.org/wiki/File:OWINO_MARKET._front_view.jpg" },
  },
  infrastructure: { image: hoimaAirport, caption: "Infrastructure photograph: Kabalega International Airport" },
  energy: {
    image: karumaStation.url,
    caption: "Energy photograph: Karuma underground powerhouse · UEGCL",
    source: { label: "UEGCL station profile", url: "https://uegcl.com/karuma-hydropower-station/" },
  },
  agriculture: {
    image: coffeeIrrigation.url,
    caption: "Agriculture photograph: coffee irrigation · Wikimedia Commons",
    source: { label: "Photograph source", url: "https://commons.wikimedia.org/" },
  },
  oil: {
    image: pipelineRoute.url,
    caption: "Oil photograph: Uganda–Tanzania pipeline route · Wikimedia Commons",
    source: { label: "EACOP project", url: "https://www.eacop.com/faqs/" },
  },
};
