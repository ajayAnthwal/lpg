import type {
  BentoTile,
  BlogArticle,
  FaqItem,
  ProcessStep,
  ProjectCase,
  TeamDivisionCard,
  TestimonialItem,
} from "@/types";

export const FUN_FACT_BENTO: BentoTile[] = [
  {
    type: "image",
    image: "/images/feature-lpg-manifold.jpg",
    imageAlt: "Multi-cylinder LPG gas manifold and changeover regulator assembly",
  },
  {
    type: "card",
    variant: "white",
    title: "Dual-Stage LPG Pressure Regulation",
    highlight: "2-Stage",
    caption: "Primary tank regulation paired with secondary point-of-use stability",
  },
  {
    type: "image",
    image: "/images/what-we-do-gas-cooker.jpg",
    imageAlt: "Clean blue LPG gas burner flame for commercial and residential cooking",
  },
  {
    type: "card",
    variant: "accent",
    title: "Solenoid Interlock & Leak Sensing",
    highlight: "Auto Shutoff",
    caption: "Gas detection triggers automatic supply isolation & fire panel alert",
  },
  {
    type: "card",
    variant: "accent",
    title: "Dedicated Engineering Divisions",
    highlight: "3 Divisions",
    caption: "LPG Systems • Kitchen Appliances • Fire Alarm & Firefighting",
  },
  {
    type: "image",
    image: "/images/faq-sprinkler-suppression.jpg",
    imageAlt: "Automatic ceiling fire sprinkler head with red thermal glass bulb",
  },
  {
    type: "card",
    variant: "white",
    title: "Pressure & Leak Verification",
    highlight: "100% Tested",
    caption: "Every joint, valve, and regulator undergoes hydrostatic & leak testing",
  },
  {
    type: "image",
    image: "/images/funfact-regulators-sensors.jpg",
    imageAlt: "Twin LPG pressure regulators, solenoid valve, and tank telemetry sensor",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Initial Consultation.",
    description:
      "We review your residential, commercial kitchen, or industrial gas and fire safety requirements across Dubai and the UAE.",
  },
  {
    number: "02",
    title: "Site Assessment.",
    description:
      "Our engineers inspect tank clearances, manifold routing, kitchen appliance loads, ventilation, and fire zone layouts on site.",
  },
  {
    number: "03",
    title: "System Planning.",
    description:
      "Detailed pipeline schematics, regulator sizing, kitchen gas drop points, and fire protection engineering plans are prepared.",
  },
  {
    number: "04",
    title: "Professional Installation.",
    description:
      "Trained technicians install LPG tanks, manifolds, pipelines, gas cookers/hobs/ovens, fire alarms, and firefighting systems.",
  },
  {
    number: "05",
    title: "Testing & Commissioning.",
    description:
      "Full pressure testing, gas leak verification, appliance flame calibration, and fire panel commissioning prior to handover.",
  },
  {
    number: "06",
    title: "Maintenance & Support.",
    description:
      "Scheduled preventive maintenance, regulator checks, sensor calibration, and fire alarm/firefighting AMC support.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "placeholder-1",
    quote:
      "Editable Client Review Placeholder — Insert verified client feedback here once supplied for a completed UAE residential villa central LPG tank, kitchen hob pipeline, and smoke detection installation.",
    author: "Client Name (Editable Placeholder)",
    role: "Villa / Residential Project • Dubai, UAE",
    divisionTag: "LPG & Kitchen Solutions",
    isPlaceholder: true,
  },
  {
    id: "placeholder-2",
    quote:
      "Editable Client Review Placeholder — Insert verified client testimonial here for a commercial restaurant kitchen gas manifold, cooker installation, and hood fire suppression commissioning project.",
    author: "Hospitality Facility Manager (Placeholder)",
    role: "Commercial Kitchen • UAE",
    divisionTag: "Commercial Kitchens & Fire Safety",
    isPlaceholder: true,
  },
  {
    id: "placeholder-3",
    quote:
      "Editable Client Review Placeholder — Insert verified client endorsement here covering annual LPG pressure regulator servicing, remote telemetry monitoring, and fire alarm & firefighting AMC.",
    author: "Property Operations Lead (Placeholder)",
    role: "Commercial Building • Dubai, UAE",
    divisionTag: "Maintenance & Fire AMC",
    isPlaceholder: true,
  },
];

export const TEAM_DIVISIONS: TeamDivisionCard[] = [
  {
    id: "lpg-crew",
    title: "LPG Pipeline Engineers",
    subtitle: "Central Gas Systems & Bulk Tanks",
    image: "/images/hero-lpg-engineer.jpg",
    imageAlt: "ISMO LPG pipeline engineer inspecting twin-gauge regulator manifold",
    href: "/lpg-solutions",
  },
  {
    id: "kitchen-crew",
    title: "Kitchen Gas Specialists",
    subtitle: "Freestanding Cookers, Hobs & Ovens",
    image: "/images/feature-kitchen-hobs.jpg",
    imageAlt: "Stainless-steel gas cooker and built-in oven kitchen gas installation",
    href: "/gas-appliances",
  },
  {
    id: "fire-crew",
    title: "Fire Protection Team",
    subtitle: "Alarms, Sprinklers & Suppression",
    image: "/images/feature-fire-safety.jpg",
    imageAlt: "Addressable fire alarm panel and sprinkler installation",
    href: "/fire-safety",
  },
  {
    id: "amc-crew",
    title: "Testing & AMC Crew",
    subtitle: "Commissioning, Sensors & Servicing",
    image: "/images/funfact-regulators-sensors.jpg",
    imageAlt: "Twin-stage LPG pressure regulators and digital telemetry sensor setup",
    href: "/contact",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "LPG Systems",
    question: "What does ISMO's LPG Central Gas System service cover?",
    answer:
      "ISMO handles full LPG central gas system design, storage tank supply and installation, multi-cylinder manifold banks, gas pipeline routing, twin-stage pressure regulators, tank level sensors, remote leak monitoring, pressure testing, and scheduled maintenance across Dubai and the UAE.",
  },
  {
    id: "faq-2",
    category: "Gas Appliances",
    question: "Do you install gas cookers, built-in gas hobs, and built-in ovens?",
    answer:
      "Yes. Our Gas Appliances & Kitchen Solutions division handles safe LPG gas connections, freestanding gas cookers, countertop and built-in gas hobs, standalone and built-in ovens, kitchen gas pipeline installation, and commercial kitchen gas systems.",
  },
  {
    id: "faq-3",
    category: "Testing",
    question: "How do you test newly installed LPG and kitchen gas pipelines?",
    answer:
      "Every pipeline installation undergoes calibrated pressure testing, leak verification at all joints and isolation valves, regulator output calibration, and appliance burner ignition checks before commissioning.",
  },
  {
    id: "faq-4",
    category: "Fire Safety",
    question: "Can ISMO integrate gas leak shutoff systems with building fire alarms?",
    answer:
      "Yes. Our dedicated Fire Safety division installs conventional and addressable fire alarm control panels, smoke and heat detectors, and solenoid gas-shutoff interlocks alongside hydrants, hose reels, sprinklers, fire pumps, extinguishers, and suppression systems.",
  },
  {
    id: "faq-5",
    category: "Maintenance",
    question: "Do you provide Annual Maintenance Contracts (AMC) for LPG and fire systems?",
    answer:
      "We offer structured preventive maintenance and inspection support for central LPG systems, pressure regulators, commercial kitchen pipelines, and full Fire Alarm & Firefighting System AMC.",
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "central-lpg-pipeline-design-and-pressure-regulation",
    title: "Central LPG Pipeline Design: Two-Stage Regulation & Leak Monitoring Essentials",
    date: "Engineering Guide",
    category: "LPG Solutions",
    excerpt:
      "How proper manifold sizing, two-stage pressure regulators, tank level telemetry, and automatic solenoid shutoffs protect residential and commercial properties.",
    image: "/images/funfact-regulators-sensors.jpg",
    imageAlt: "Twin-stage LPG pressure regulators, solenoid valve, and telemetry sensor",
    href: "/lpg-solutions",
    featured: true,
  },
  {
    slug: "safe-built-in-gas-hobs-ovens-and-kitchen-piping",
    title: "Safe Installation Guide for Built-in Gas Hobs, Cookers & Kitchen Pipelines",
    date: "Kitchen Solutions",
    category: "Gas Appliances",
    excerpt:
      "Key clearance, shutoff valve accessibility, and pressure-matching practices for villa built-in gas hobs, ovens, and commercial kitchens.",
    image: "/images/about-kitchen-overlap.jpg",
    imageAlt: "Modern built-in black glass gas hob and built-in stainless oven",
    href: "/gas-appliances",
  },
  {
    slug: "fire-alarm-sprinklers-and-firefighting-amc-checklist",
    title: "Fire Alarm, Sprinkler & Pump Room Maintenance: Why Regular AMC Matters",
    date: "Fire Safety Guide",
    category: "Fire Protection",
    excerpt:
      "What routine testing covers across addressable fire alarm panels, smoke detectors, fire hydrants, hose reels, and suppression units.",
    image: "/images/faq-sprinkler-suppression.jpg",
    imageAlt: "Automatic fire sprinkler system and suppression equipment",
    href: "/fire-safety",
  },
];

export const PROJECT_SHOWCASE: ProjectCase[] = [
  {
    id: "proj-central-tank",
    title: "Villa & Compound Central LPG Storage & Distribution",
    sector: "Residential • Dubai / UAE",
    propertyType: "Private Villas & Townhouse Compounds",
    division: "lpg",
    summary:
      "Design, bulk LPG tank siting, two-stage pressure regulation, level monitoring, and concealed kitchen drop lines across residential properties.",
    challenge:
      "Delivering safe, constant LPG pressure from a central external supply point to multiple indoor kitchens without cluttering exterior walls or sacrificing shutoff accessibility.",
    solution:
      "Engineered a balanced central supply network with first-stage regulation at the storage manifold, second-stage regulators at each villa meter box, and sleeved copper branch lines terminating in accessible isolation valves.",
    scope: [
      "LPG Storage Tank Supply & Installation.",
      "LPG Pressure Regulators, Valves & Control Systems.",
      "LPG Tank Level Sensors & Monitoring Systems.",
      "Kitchen Gas Pipeline Installation.",
    ],
    deliverables: [
      "As-built piping schematic & regulator pressure schedule",
      "Calibrated pressure-hold & joint leak verification report",
      "Emergency shutoff valve labeling at meter & kitchen drops",
    ],
    image: "/images/feature-lpg-manifold.jpg",
    imageAlt: "Central LPG gas manifold and changeover cylinder bank system",
  },
  {
    id: "proj-villa-appliances",
    title: "Residential Built-in Gas Hob, Cooker & Built-in Oven Suite",
    sector: "Residential Kitchens • Dubai",
    propertyType: "Luxury Apartments, Villas & Renovations",
    division: "appliances",
    summary:
      "Concealed copper kitchen gas pipeline routing, accessible emergency valves, built-in glass hob & oven calibration, and gas leak alarm safety.",
    challenge:
      "Integrating modern tempered-glass 5-burner built-in gas hobs and wall-column built-in ovens into designer cabinetry while maintaining code-compliant clearances, heat protection, and instant shutoff access.",
    solution:
      "Routed insulated rigid-to-flexible stainless connections away from oven exhaust zones, fitted dedicated cabinet-side brass shutoff valves, balanced every burner injector for clean blue flames, and linked a low-level LPG leak sensor.",
    scope: [
      "LPG Gas Connections.",
      "Built-in Gas Hobs.",
      "Built-in Ovens.",
      "Gas Appliance Installation & Maintenance.",
    ],
    deliverables: [
      "Complete burner flame & flame-failure safety check",
      "Certified braided flexible hose & isolation valve installation",
      "Handover safety briefing for household isolation control",
    ],
    image: "/images/about-kitchen-overlap.jpg",
    imageAlt: "Modern built-in black glass gas hob and built-in stainless oven in Dubai villa",
  },
  {
    id: "proj-commercial-kitchen",
    title: "Commercial Restaurant Kitchen Manifold & Gas Interlock System",
    sector: "Hospitality & F&B • UAE",
    propertyType: "Restaurants, Cafes & Cloud Kitchens",
    division: "appliances",
    summary:
      "High-output cylinder manifold bank feeding multiple commercial gas cookers, wok ranges, and ovens with automated solenoid gas shutoff.",
    challenge:
      "Maintaining peak burner output across simultaneous commercial ranges while ensuring gas shuts off instantly during exhaust failure, manual emergency stop, or fire suppression activation.",
    solution:
      "Installed a duty/standby automatic changeover manifold header feeding a sized commercial kitchen line with quick-disconnect appliance hoses, solenoid shutoff interlocked to the exhaust hood, and an exit-mounted knock-off button.",
    scope: [
      "LPG Gas Manifold & Cylinder Bank Installation.",
      "Commercial Kitchen Gas Systems.",
      "Gas Cookers.",
      "LPG Remote Monitoring & Automatic Alarm Systems.",
    ],
    deliverables: [
      "Live solenoid interlock trip verification test",
      "Full multi-burner simultaneous pressure stability check",
      "Floor-level LPG leak detector calibration & alarm check",
    ],
    image: "/images/freestanding-gas-cooker-oven.jpg",
    imageAlt: "Modern freestanding 5-burner stainless-steel gas cooker and glass-door oven",
  },
  {
    id: "proj-gas-pipeline-retrofit",
    title: "LPG Gas Pipeline Testing, Pressure Regulation & Upgrade Scope",
    sector: "Commercial & Residential • Dubai",
    propertyType: "Existing Properties & Fit-Outs",
    division: "lpg",
    summary:
      "Condition inspection, regulator & valve replacement, leak rectification, and pressure testing for existing LPG pipeline networks.",
    challenge:
      "Aging regulators, worn flexible hoses, and undocumented branch joints causing inconsistent flame pressure and safety audit concerns during tenancy renewals or renovations.",
    solution:
      "Conducted full section-by-section isolation testing, replaced expired valves and twin-stage regulators with calibrated assemblies, sleeved unprotected wall crossings, and verified zero pressure drop across the entire line.",
    scope: [
      "LPG Gas Pipeline Installation, Testing & Maintenance.",
      "LPG Pressure Regulators, Valves & Control Systems.",
      "LPG Gas Connections.",
      "Gas Ovens.",
    ],
    deliverables: [
      "Pre- and post-rectification pressure test readings",
      "Replacement log for regulators, valves & flexible hoses",
      "Clear identification tags on main & kitchen isolation valves",
    ],
    image: "/images/hero-lpg-engineer.jpg",
    imageAlt: "Gas safety engineer inspecting twin-gauge LPG regulator manifold",
  },
  {
    id: "proj-level-telemetry",
    title: "Bulk LPG Tank Level Sensors & Remote Alarm Monitoring",
    sector: "Hospitality & Industrial • UAE",
    propertyType: "Hotels, Catering Hubs & Plants",
    division: "lpg",
    summary:
      "Continuous tank reserve telemetry paired with floor-level LPG gas detectors and automatic emergency alarm notifications.",
    challenge:
      "Preventing unexpected gas outages during peak commercial operations while giving facility teams immediate warning of abnormal pressure drops or low-level gas leaks.",
    solution:
      "Mounted calibrated level telemetry sensors across bulk LPG reserves linked to a dedicated monitoring indicator and installed low-level leak detectors tied directly to audible/visual strobes and automatic solenoid isolation.",
    scope: [
      "LPG Tank Level Sensors & Monitoring Systems.",
      "LPG Remote Monitoring & Automatic Alarm Systems.",
      "LPG Central Gas System Design, Installation & Maintenance.",
      "LPG Storage Tank Supply & Installation.",
    ],
    deliverables: [
      "Verified low-level refill threshold alert testing",
      "Live leak-sensor bump test & solenoid closure timing",
      "Sealed weatherproof conduit & junction inspection",
    ],
    image: "/images/funfact-regulators-sensors.jpg",
    imageAlt: "Twin-stage LPG pressure regulators and digital telemetry sensor",
  },
  {
    id: "proj-fire-alarm",
    title: "Addressable Fire Alarm, Smoke & Heat Detection Network",
    sector: "Commercial & Retail • Dubai / UAE",
    propertyType: "Offices, Retail & Hospitality",
    division: "fire-safety",
    summary:
      "End-to-end loop design, optical smoke and kitchen heat detector siting, FACP programming, and live commissioning.",
    challenge:
      "Delivering fast, zone-accurate early fire warning across mixed spaces (offices, corridors, and hot kitchen zones) while eliminating false alarms and ensuring clean LPG shutoff interlocks.",
    solution:
      "Engineered a zoned addressable fire alarm loop pairing optical smoke detectors for general spaces with thermal/rate-of-rise heat detectors in kitchens, programmed cause-and-effect relays on the FACP, and verified backup battery operation.",
    scope: [
      "Conventional & Addressable Fire Alarm Systems.",
      "Smoke & Heat Detector Installation.",
      "Fire Alarm Control Panel Installation & Programming.",
      "Fire Alarm Testing, Inspection & Commissioning.",
    ],
    deliverables: [
      "Complete device-by-device address & zone test sheet",
      "Battery standby & mains-failure simulation verification",
      "Live relay check linking FACP to emergency gas shutoff",
    ],
    image: "/images/feature-fire-safety.jpg",
    imageAlt: "Addressable red fire alarm control panel and sprinkler riser piping",
  },
  {
    id: "proj-firefighting-hydrants",
    title: "Firefighting Hydrants, Hose Reels, Sprinklers & Pump Room",
    sector: "Commercial & Industrial • UAE",
    propertyType: "Warehouses, Towers & Complexes",
    division: "fire-safety",
    summary:
      "Hydraulic firefighting distribution including risers, landing valves, hose reels, automatic ceiling sprinklers, and fire pump sets.",
    challenge:
      "Maintaining balanced static and dynamic pressure across multi-level risers, yard hydrants, and automatic sprinkler branches with reliable pump cut-in automation.",
    solution:
      "Installed grooved red-coated distribution mains, landing valve cabinets, swing-arm hose reels, temperature-rated pendent sprinklers, and pressure-controlled electric/jockey/diesel pump assemblies validated by hydrostatic and churn testing.",
    scope: [
      "Firefighting System Design & Installation.",
      "Fire Hydrant System Installation & Maintenance.",
      "Fire Hose Reel System Installation & Maintenance.",
      "Automatic Fire Sprinkler Systems.",
      "Fire Pump & Pump Room Installation and Maintenance.",
    ],
    deliverables: [
      "Hydrostatic pressure test & flow-switch alarm verification",
      "Pump cut-in / cut-out setpoint calibration report",
      "Accessible valve signage & supervisory tamper checks",
    ],
    image: "/images/faq-sprinkler-suppression.jpg",
    imageAlt: "Automatic ceiling fire sprinkler head with red thermal bulb",
  },
  {
    id: "proj-suppression-amc",
    title: "Fire Suppression, Extinguishers & Annual Maintenance AMC",
    sector: "Hospitality & Facilities • Dubai / UAE",
    propertyType: "Commercial Kitchens, Offices & Buildings",
    division: "fire-safety",
    summary:
      "Ongoing fire safety compliance program covering kitchen suppression, Class K/CO2/ABC extinguishers, inspection audits, and scheduled AMC.",
    challenge:
      "Keeping alarms, smoke detectors, hydrants, suppression tanks, and portable extinguishers continuously compliant and fault-free throughout the year.",
    solution:
      "Deployed a structured Annual Maintenance Contract (AMC) scheduling routine sensor cleaning, pressure gauge checks, extinguisher servicing, pump churn runs, and rapid defect rectification.",
    scope: [
      "Fire Suppression Systems Installation & Maintenance.",
      "Fire Extinguishers Supply, Installation & Servicing.",
      "Fire Safety Inspection, Testing & Certification Support.",
      "Fire Alarm & Firefighting System AMC.",
    ],
    deliverables: [
      "Scheduled preventive inspection & testing checklist logs",
      "Updated service tagging on extinguishers & suppression units",
      "Priority callout readiness for alarm or valve faults",
    ],
    image: "/images/faq-smoke-detector.jpg",
    imageAlt: "Ceiling-mounted optical smoke detector maintained under annual AMC",
  },
];
