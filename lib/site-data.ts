export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export interface PageSearchItem {
  title: string;
  href: string;
  category: string;
  description: string;
}

export const SITE_BRAND = {
  name: "AgriVanta",
  tagline: "Growing a Smarter Future",
  email: "info@xyz.com",
  phone: "+91 00000 00000",
  address: "420 Precision Way, Des Moines, IA 50309",
  copyright: "Copyright 2026 . All rights reserved. Powered by Lestow.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services", description: "6 specialized field-to-market services" },
      { label: "Nutrient Management", href: "/services/nutrient-management", description: "Precision NPK & foliar scheduling" },
      { label: "Crop Planning", href: "/services/crop-planning", description: "AI rotation & seasonal yield modeling" },
      { label: "Farm Mechanization", href: "/services/farm-mechanization", description: "Autonomous tractors & smart planters" },
      { label: "Irrigation & Water", href: "/services/irrigation-water", description: "Automated drip & moisture telemetry" },
      { label: "Post-Harvest & Market", href: "/services/post-harvest", description: "Cold chain & direct buyer access" },
      { label: "Precision Farming", href: "/services/precision-farming", description: "RTK-GPS & variable-rate application" },
    ],
  },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Knowledge Hub", href: "/resources", description: "Guides, calculators & technical manuals" },
      { label: "Farmer Case Studies", href: "/resources/case-studies", description: "Verified yield & ROI outcomes" },
      { label: "News & Insights", href: "/insights", description: "Latest research & agronomy articles" },
      { label: "FAQ", href: "/resources/faq", description: "Common questions answered" },
      { label: "Careers", href: "/careers", description: "Join our agronomy & robotics team" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const SOLUTIONS_DATA = [
  {
    slug: "quality-seeds",
    href: "/solutions",
    title: "QUALITY SEEDS",
    shortDesc: "High-germination climate-resilient seeds engineered for stronger root architecture and superior yields.",
    image: "/images/seeds-planting.jpg",
    badge: "98.4% Germination",
    highlights: [
      "Drought-tolerant & salinity-resistant hybrid cultivars",
      "Microbial seed-coatings for rapid early-stage emergence",
      "Region-specific genetics tested across 45+ microclimates",
      "Non-GMO & certified organic seed lines available",
    ],
    metrics: [
      { label: "Yield Uplift", value: "+28%" },
      { label: "Water Efficiency", value: "+32%" },
      { label: "Germination Rate", value: "98.4%" },
    ],
  },
  {
    slug: "crop-protection",
    href: "/solutions",
    title: "CROP PROTECTION",
    shortDesc: "Targeted biological defense and AI-guided early blight detection to safeguard every acre.",
    image: "/images/crop-protection.jpg",
    badge: "Bio-Safe IPM",
    highlights: [
      "Botanical & microbial bio-pesticides safe for pollinators",
      "Early fungal & pest outbreak alerts via leaf-level vision",
      "Integrated Pest Management (IPM) seasonal protocols",
      "Zero chemical residue at harvest for export compliance",
    ],
    metrics: [
      { label: "Crop Loss Reduction", value: "82%" },
      { label: "Pollinator Safety", value: "100%" },
      { label: "Spray Precision", value: "96%" },
    ],
  },
  {
    slug: "agri-innovation",
    href: "/solutions",
    title: "AGRI INNOVATION",
    shortDesc: "Autonomous spray drones, LoRaWAN soil telemetry, and satellite NDVI analytics in one platform.",
    image: "/images/agri-drone.jpg",
    badge: "AI Powered",
    highlights: [
      "Multispectral drone scouting with 2cm/pixel resolution",
      "Real-time evapotranspiration & root-zone moisture telemetry",
      "Variable-rate prescription maps exported to any tractor",
      "24/7 AI agronomy copilot for disease & irrigation alerts",
    ],
    metrics: [
      { label: "Scouting Speed", value: "15x" },
      { label: "Input Waste Cut", value: "35%" },
      { label: "ROI Payback", value: "1 Season" },
    ],
  },
  {
    slug: "agriculture-consultancy",
    href: "/solutions",
    title: "AGRICULTURE CONSULTANCY",
    shortDesc: "One-on-one field advisory covering crop selection, seasonal planning, and certified organic transitions.",
    image: "/images/agriculture-consultancy.jpg",
    badge: "Expert Advisory",
    highlights: [
      "Expert Consultation",
      "Crop Selection",
      "Farming Guidance",
      "Organic Farming Advice",
    ],
    metrics: [
      { label: "Farm Margin Uplift", value: "+31%" },
      { label: "Advisory Regions", value: "18+" },
      { label: "Field Agronomists", value: "120+" },
    ],
  },
];

export const SERVICES_DATA = [
  {
    slug: "nutrient-management",
    href: "/services",
    title: "NUTRIENT MANAGEMENT",
    shortDesc: "Balanced, lab-verified crop nutrition for stronger root systems and healthier growth.",
    icon: "leaf",
    details: "Our agronomists combine grid-based soil spectroscopy with real-time plant tissue analysis to craft exact nutrient schedules—eliminating over-application while maximizing uptake during critical vegetative and flowering stages.",
    deliverables: ["Grid Soil NPK & Micronutrient Mapping", "Custom Foliar & Fertigation Calendars", "Carbon-to-Nitrogen Ratio Balancing"],
  },
  {
    slug: "crop-planning",
    href: "/services",
    title: "CROP PLANNING SOLUTIONS",
    shortDesc: "Data-driven crop rotation, climate modeling, and seasonal planning for higher profitability.",
    icon: "calendar",
    details: "Using 10-year historical weather patterns, soil moisture reserves, and commodity demand forecasts, we design multi-season crop rotations that break pest cycles and maximize net margin per hectare.",
    deliverables: ["Multi-Season Rotation Blueprints", "GDD (Growing Degree Days) Forecasts", "Intercropping & Cover-Crop Pairing"],
  },
  {
    slug: "farm-mechanization",
    href: "/services",
    title: "FARM MECHANIZATION",
    shortDesc: "Precision planters, autonomous tractors, and smart harvesters for faster field operations.",
    icon: "tractor",
    details: "We equip farms with RTK-guided autonomous implements, variable-depth seeders, and low-compaction harvesters—available via flexible fleet-as-a-service or direct integration.",
    deliverables: ["RTK-GPS Auto-Steer Retrofits", "Variable-Rate Seeding & Spraying", "Preventative Fleet Telemetry"],
  },
  {
    slug: "irrigation-water",
    href: "/services",
    title: "IRRIGATION & WATER MANAGEMENT",
    shortDesc: "Automated drip & micro-sprinkler systems driven by root-zone moisture sensors.",
    icon: "droplet",
    details: "Stop guessing when to irrigate. Our solar-powered moisture probes trigger automated drip valves only when root-zone tension reaches crop-specific thresholds, saving millions of liters per season.",
    deliverables: ["Automated Subsurface Drip Design", "Solar Valve & Pump Telemetry", "Evapotranspiration-Based Scheduling"],
  },
  {
    slug: "post-harvest",
    href: "/services",
    title: "POST-HARVEST & MARKET ACCESS",
    shortDesc: "Smart cold-chain storage, AI optical grading, and direct-to-enterprise buyer connections.",
    icon: "layers",
    details: "Up to 30% of harvest value is lost after picking. TerraPulse connects growers to solar cold-storage hubs, automated quality grading, and verified B2B food-processor contracts.",
    deliverables: ["IoT-Monitored Cold Chain Hubs", "Traceability & Digital Harvest Passports", "Direct B2B Offtake Agreements"],
  },
  {
    slug: "precision-farming",
    href: "/services",
    title: "AGRI-TECH & PRECISION FARMING",
    shortDesc: "Satellite NDVI, drone thermal imaging, and unified farm OS for confident daily decisions.",
    icon: "cpu",
    details: "Unify every sensor, tractor, weather station, and satellite pass inside the TerraPulse Farm OS. Spot nitrogen deficiencies or irrigation leaks days before they become visible to the naked eye.",
    deliverables: ["48-Hour Satellite NDVI Updates", "Drone Multispectral Prescription Maps", "Mobile Offline-First Field App"],
  },
];

export const PRODUCTS_DATA = [
  {
    slug: "smart-sensors",
    href: "/products",
    name: "TerraProbe X4 Soil & Weather Node",
    category: "IoT Hardware",
    price: "$349 / node",
    image: "/images/smart-irrigation.jpg",
    summary: "Solar-powered 4-depth soil moisture, EC, pH, and NPK sensor with 10km LoRaWAN range.",
    specs: ["4-Depth Moisture & Temp (10–80cm)", "Real-time NPK & Salinity (EC)", "5-Year LiFePO4 Solar Battery", "IP68 Submersible Titanium Housing"],
  },
  {
    slug: "agri-drones",
    href: "/products",
    name: "AeroPulse V8 Autonomous Spray Drone",
    category: "Robotics & Drones",
    price: "$8,900 / unit",
    image: "/images/agri-drone.jpg",
    summary: "40L payload precision spraying & multispectral mapping drone covering 45 acres per hour.",
    specs: ["40L Smart Tank + Centrifugal Nozzles", "Terrain-Following Millimeter Radar", "15-Minute Dual-Battery Hot Swap", "RTK Centimeter-Level Flight Path"],
  },
  {
    slug: "bio-fertilizers",
    href: "/products",
    name: "MicroBloom™ Nitrogen & Mycorrhiza Complex",
    category: "Biological Inputs",
    price: "$68 / acre pack",
    image: "/images/seeds-planting.jpg",
    summary: "Concentrated consortium of endophytic nitrogen-fixers and phosphorus-solubilizing microbes.",
    specs: ["10⁹ CFU/mL Viable Microbial Count", "Compatible with Drip & Foliar Sprayers", "24-Month Ambient Shelf Stability", "OMRI Listed for Organic Production"],
  },
];

export const INSIGHTS_DATA = [
  {
    slug: "digital-tools-smarter-farming",
    href: "/insights",
    date: "DECEMBER 12, 2026",
    category: "Precision Tech",
    title: "DIGITAL TOOLS FOR SMARTER FARMING",
    excerpt: "How AI-driven satellite telemetry, LoRaWAN soil probes, and mobile agronomy dashboards are cutting input costs by 32%.",
    image: "/images/farmer-tablet.jpg",
    readTime: "5 min read",
    author: "Dr. Elena Vance, Chief Agronomist",
  },
  {
    slug: "efficient-irrigation-better-yields",
    href: "/insights",
    date: "DECEMBER 04, 2026",
    category: "Water Tech",
    title: "EFFICIENT IRRIGATION FOR BETTER YIELDS",
    excerpt: "Automated root-zone fertigation and solar drip networks that deliver 40% water savings without sacrificing grain fill.",
    image: "/images/smart-irrigation.jpg",
    readTime: "6 min read",
    author: "Marcus Chen, Hydro-Systems Lead",
  },
  {
    slug: "natural-ways-boost-crop-quality",
    href: "/insights",
    date: "NOVEMBER 22, 2026",
    category: "Regenerative Ag",
    title: "NATURAL WAYS TO BOOST CROP QUALITY",
    excerpt: "Rebuilding soil microbiome diversity with cover crops, humic complexes, and targeted bio-stimulants for nutrient-dense harvests.",
    image: "/images/fresh-produce.jpg",
    readTime: "4 min read",
    author: "Priya Nair, Soil Microbiologist",
  },
];

export const ALL_PAGES_INDEX: PageSearchItem[] = [
  { title: "Home — TerraPulse AgriTech", href: "/", category: "Core", description: "Smart agriculture solutions, precision tech, and sustainable farming." },
  { title: "About Us", href: "/about", category: "Company", description: "Our 20+ year mission empowering 10,000+ farms with science and technology." },
  { title: "All Solutions", href: "/solutions", category: "Solutions", description: "Complete agro solutions from seeds to autonomous robotics." },
  { title: "Quality Seeds & Genetics", href: "/solutions/quality-seeds", category: "Solutions", description: "Drought-tolerant and high-germination hybrid seeds." },
  { title: "Smart Farm Inputs", href: "/solutions/farm-inputs", category: "Solutions", description: "Nano-nutrients, bio-fertilizers, and soil conditioners." },
  { title: "Crop Protection", href: "/solutions/crop-protection", category: "Solutions", description: "Pollinator-safe biological pest and disease defense." },
  { title: "Agri Innovation & Drones", href: "/solutions/agri-innovation", category: "Solutions", description: "Autonomous drones, AI vision, and satellite NDVI." },
  { title: "All Services", href: "/services", category: "Services", description: "Six specialized field-to-market agronomy services." },
  { title: "Nutrient Management", href: "/services/nutrient-management", category: "Services", description: "Precision soil testing and variable-rate NPK scheduling." },
  { title: "Crop Planning Solutions", href: "/services/crop-planning", category: "Services", description: "AI crop rotation and seasonal yield modeling." },
  { title: "Farm Mechanization", href: "/services/farm-mechanization", category: "Services", description: "Autonomous tractors, smart planters, and RTK auto-steer." },
  { title: "Irrigation & Water Management", href: "/services/irrigation-water", category: "Services", description: "Automated drip irrigation and moisture telemetry." },
  { title: "Post-Harvest & Market Access", href: "/services/post-harvest", category: "Services", description: "Cold chain storage, grading, and B2B market linkage." },
  { title: "Agri-Tech & Precision Farming", href: "/services/precision-farming", category: "Services", description: "Unified Farm OS with satellite and sensor analytics." },
  { title: "Products Catalog", href: "/products", category: "Products", description: "Browse IoT sensors, autonomous drones, and bio-inputs." },
  { title: "TerraProbe X4 Soil Sensors", href: "/products/smart-sensors", category: "Products", description: "LoRaWAN solar soil moisture, pH, and NPK probes." },
  { title: "AeroPulse V8 Agri-Drones", href: "/products/agri-drones", category: "Products", description: "40L autonomous spraying and multispectral mapping drone." },
  { title: "MicroBloom Bio-Fertilizers", href: "/products/bio-fertilizers", category: "Products", description: "Nitrogen-fixing and mycorrhizal microbial blends." },
  { title: "Resources & Knowledge Hub", href: "/resources", category: "Resources", description: "Agronomy guides, ROI calculators, and technical docs." },
  { title: "Farmer Case Studies", href: "/resources/case-studies", category: "Resources", description: "Verified yield and cost-reduction results across farms." },
  { title: "Sustainability & Carbon Impact", href: "/resources/sustainability", category: "Resources", description: "Water saved, soil carbon sequestered, and ESG metrics." },
  { title: "Frequently Asked Questions", href: "/resources/faq", category: "Resources", description: "Answers on hardware, agronomy support, and pricing." },
  { title: "News & Insights", href: "/insights", category: "Insights", description: "Latest AgriTech research, field notes, and industry trends." },
  { title: "Digital Tools for Smarter Farming", href: "/insights/digital-tools-smarter-farming", category: "Insights", description: "How telemetry and AI dashboards cut farm input costs." },
  { title: "Efficient Irrigation for Better Yields", href: "/insights/efficient-irrigation-better-yields", category: "Insights", description: "Saving 40% water with root-zone sensor automation." },
  { title: "Natural Ways to Boost Crop Quality", href: "/insights/natural-ways-boost-crop-quality", category: "Insights", description: "Rebuilding soil microbiome for nutrient-dense harvests." },
  { title: "Contact & Consultation", href: "/contact", category: "Company", description: "Book a free farm audit or speak with an agronomist." },
  { title: "Careers at TerraPulse", href: "/careers", category: "Company", description: "Open roles in agronomy, robotics, AI, and field ops." },
];
