import type { DetailedServiceItem, DivisionKey } from "@/types";

interface ServiceSeed {
  slug: string;
  title: string;
  summary: string;
  division: DivisionKey;
  image: string;
  imageAlt: string;
  deliverables: string[];
  applications: string[];
  safetyChecks: string[];
}

const DIVISION_META: Record<
  DivisionKey,
  {
    label: string;
    overviewExtra: string;
    defaultFaq: { q: string; a: string };
  }
> = {
  lpg: {
    label: "LPG Gas Services",
    overviewExtra:
      "Every LPG system delivered by ISMO Gas Pipeline Installation and Maintenance is engineered around stable delivery pressure, clean routing, accessible isolation valves, and documented leak verification across Dubai and the UAE.",
    defaultFaq: {
      q: "Do you handle both new LPG installations and maintenance of existing systems?",
      a: "Yes. We support new construction central LPG layouts, retrofits, regulator upgrades, leak troubleshooting, pressure testing, and scheduled preventive maintenance.",
    },
  },
  appliances: {
    label: "Gas Appliances & Kitchen Solutions",
    overviewExtra:
      "Our kitchen gas specialists focus on safe LPG gas connections, freestanding gas cookers, countertop and built-in gas hobs, gas ovens, built-in ovens, and commercial kitchen ranges — keeping cabinetry clean and emergency shutoff valves easy to reach.",
    defaultFaq: {
      q: "Can you connect newly purchased gas cookers, built-in hobs, or ovens?",
      a: "Yes. Our technicians connect domestic and commercial cookers, built-in hobs, and gas ovens with certified flexible couplings, burner flame calibration, and full leak testing.",
    },
  },
  "fire-safety": {
    label: "Fire Safety Services",
    overviewExtra:
      "ISMO's dedicated Fire Safety division operates alongside our LPG team to deliver detection, alarm programming, hydraulic firefighting, suppression, commissioning, inspection support, and Annual Maintenance Contracts (AMC) across UAE properties.",
    defaultFaq: {
      q: "Can this fire safety service be paired with an Annual Maintenance Contract (AMC)?",
      a: "Yes. We offer scheduled inspection, functional testing, sensor/valve servicing, and emergency callout support under structured Fire Alarm & Firefighting System AMC plans.",
    },
  },
};

function buildService(seed: ServiceSeed): DetailedServiceItem {
  const meta = DIVISION_META[seed.division];
  const cleanName = seed.title.replace(/\.$/, "");

  return {
    slug: seed.slug,
    title: seed.title,
    summary: seed.summary,
    division: seed.division,
    divisionLabel: meta.label,
    image: seed.image,
    imageAlt: seed.imageAlt,
    overview: [
      `${cleanName} is executed by ISMO Gas Pipeline Installation and Maintenance for residential, commercial, hospitality, and industrial facilities across Dubai and the UAE. ${seed.summary}`,
      meta.overviewExtra,
    ],
    deliverables: seed.deliverables,
    applications: seed.applications,
    safetyChecks: seed.safetyChecks,
    faqs: [
      {
        question: `How does ISMO plan and execute ${cleanName}?`,
        answer: `We begin with an initial consultation and on-site technical assessment, prepare the system layout and component sizing, complete neat installation, and perform full pressure, leak, or functional commissioning prior to handover.`,
      },
      {
        question: meta.defaultFaq.q,
        answer: meta.defaultFaq.a,
      },
      {
        question: `How can I request a quote for ${cleanName} in Dubai or the UAE?`,
        answer: `Call or WhatsApp +971 54 155 9695, email ismogaspipelineinstallationand@gmail.com, or submit your property details through our Contact page to schedule a site assessment.`,
      },
    ],
  };
}

export const ALL_SERVICES: DetailedServiceItem[] = [
  // =========================================================================
  // LPG GAS SERVICES (7)
  // =========================================================================
  buildService({
    slug: "lpg-central-gas-system-design-installation-maintenance",
    title: "LPG Central Gas System Design, Installation & Maintenance.",
    summary:
      "Engineered central distribution networks tailored for residential villas, multi-unit towers, hospitality venues, and industrial facilities.",
    division: "lpg",
    image: "/images/lpg-central-tank-system.jpg",
    imageAlt: "Above-ground LPG central gas storage tank with fire deluge piping and safety signage",
    deliverables: [
      "Load calculation and central LPG piping schematic design",
      "Main supply risers, branch distribution lines, and meter cabinets",
      "First-stage and second-stage pressure regulator stations",
      "Emergency shutoff solenoid valve integration",
      "Hydrostatic/pneumatic pressure testing & commissioning",
      "Preventive maintenance and periodic leak audits",
    ],
    applications: ["Residential Villas", "Apartment Buildings", "Hotels & Restaurants", "Staff Accommodations", "Industrial Units"],
    safetyChecks: [
      "Joint-by-joint leak detection and pressure-hold verification",
      "Clear color-coding and directional flow labeling on gas risers",
      "Accessible main and branch emergency isolation valves",
      "Ventilation verification around regulator and meter enclosures",
    ],
  }),
  buildService({
    slug: "lpg-storage-tank-supply-installation",
    title: "LPG Storage Tank Supply & Installation.",
    summary:
      "Above-ground and underground bulk LPG storage tank siting, foundation coordination, safety relief routing, and full commissioning.",
    division: "lpg",
    image: "/images/lpg-central-tank-system.jpg",
    imageAlt: "Above-ground LPG central gas storage tank with red fire deluge piping and safety signage",
    deliverables: [
      "Tank capacity sizing based on daily/peak LPG consumption",
      "Above-ground or underground siting and clearance review",
      "Foundation, earthing/grounding, and protective barrier coordination",
      "Filler line, pressure relief valves, and level gauge installation",
      "Vaporizer and primary regulator station tie-in",
      "Commissioning support and ongoing tank safety inspection",
    ],
    applications: ["Villa Compounds", "Commercial Kitchen Hubs", "Hotels & Resorts", "Industrial Heating Plants", "Mixed-Use Developments"],
    safetyChecks: [
      "Safety clearance and access checks for LPG tanker filling",
      "Proper earthing continuity and lightning protection verification",
      "Relief valve orientation and protective cap inspection",
      "Leak testing on tank flanges, dip tubes, and service valves",
    ],
  }),
  buildService({
    slug: "lpg-gas-pipeline-installation-testing-maintenance",
    title: "LPG Gas Pipeline Installation, Testing & Maintenance.",
    summary:
      "Seamless steel, copper, and certified gas-grade piping installed with pressure testing, leak verification, and scheduled servicing.",
    division: "lpg",
    image: "/images/hero-lpg-engineer.jpg",
    imageAlt: "Gas engineer inspecting twin-gauge LPG pipeline pressure manifold",
    deliverables: [
      "Concealed and exposed LPG gas pipeline fabrication & routing",
      "Heavy-duty pipe supports, clamps, sleeves, and corrosion coating",
      "Welded, brazed, and compression joint assembly",
      "Calibrated pressure gauge testing and leak documentation",
      "Existing pipeline fault finding, rerouting, and valve replacement",
    ],
    applications: ["Residential Kitchens", "Commercial Restaurants", "Central Plant Rooms", "Bakeries & Laundries", "Warehouses"],
    safetyChecks: [
      "Zero-pressure-drop hold test before gas introduction",
      "Protective sleeving through walls, slabs, and concealed cavities",
      "Corrosion and joint inspection for exposed outdoor pipework",
      "Emergency shutoff valve accessibility check",
    ],
  }),
  buildService({
    slug: "lpg-gas-manifold-cylinder-bank-installation",
    title: "LPG Gas Manifold & Cylinder Bank Installation.",
    summary:
      "High-capacity commercial and residential cylinder manifold banks engineered with balanced changeover headers and heavy-duty pigtails.",
    division: "lpg",
    image: "/images/feature-lpg-manifold.jpg",
    imageAlt: "Multi-cylinder LPG manifold and changeover regulator bank",
    deliverables: [
      "Multi-cylinder rack and weather-protected enclosure setup",
      "Copper/braided high-pressure pigtails with non-return valves",
      "Automatic or manual duty/standby changeover header assembly",
      "Wall-mounted pressure gauges and isolation ball valves",
      "Safe cylinder changeover labeling and maintenance check",
    ],
    applications: ["Restaurants & Cafes", "Catering Kitchens", "Villas & Townhouses", "Labor Camps", "Light Commercial Sites"],
    safetyChecks: [
      "Restraint chaining and upright stability for every cylinder",
      "Pigtail integrity check for kinks, wear, or brittle hoses",
      "Changeover valve balance test for uninterrupted supply",
      "Cross-ventilation check inside cylinder storage bay",
    ],
  }),
  buildService({
    slug: "lpg-pressure-regulators-valves-control-systems",
    title: "LPG Pressure Regulators, Valves & Control Systems.",
    summary:
      "First-stage and second-stage pressure regulation, emergency isolation valves, and automatic safety shutoff control assemblies.",
    division: "lpg",
    image: "/images/funfact-regulators-sensors.jpg",
    imageAlt: "Twin-stage LPG pressure regulators and brass solenoid shutoff valve",
    deliverables: [
      "First-stage high-pressure and second-stage low-pressure regulators",
      "Over-pressure shutoff (OPSO) and under-pressure protection valves",
      "Manual quarter-turn isolation valves and emergency knock-off switches",
      "Solenoid gas shutoff valves linked to gas detection or fire alarms",
      "Pressure gauge replacement and outlet pressure calibration",
    ],
    applications: ["Central LPG Rooms", "Commercial Kitchen Headers", "Villa Meter Boxes", "Boiler & Heating Lines", "Process Plants"],
    safetyChecks: [
      "Outlet mbar/PSI calibration verified against appliance rating",
      "Solenoid fail-safe closure test during power interruption",
      "Vent breather orientation and insect-screen clearance check",
      "Periodic diaphragm aging and creep-pressure testing",
    ],
  }),
  buildService({
    slug: "lpg-tank-level-sensors-monitoring-systems",
    title: "LPG Tank Level Sensors & Monitoring Systems.",
    summary:
      "Accurate tank contents gauging and real-time level sensor calibration to keep bulk gas reserves predictable and uninterrupted.",
    division: "lpg",
    image: "/images/funfact-regulators-sensors.jpg",
    imageAlt: "Digital LPG level telemetry sensor and analog pressure gauge assembly",
    deliverables: [
      "Magnetic float and telemetry tank level gauge installation",
      "Low-level refill threshold configuration and visual readout setup",
      "Multi-tank level monitoring integration for facility teams",
      "Sensor calibration, wiring inspection, and fault replacement",
    ],
    applications: ["Villa Compounds", "Hotel Complexes", "Commercial Towers", "Industrial LPG Yards", "Central Catering Units"],
    safetyChecks: [
      "Hazardous-area rated sensor conduit and gland verification",
      "Cross-check between mechanical dial gauge and digital readout",
      "Low-level alert test before refill exhaustion",
      "Weatherproof junction box sealing inspection",
    ],
  }),
  buildService({
    slug: "lpg-remote-monitoring-automatic-alarm-systems",
    title: "LPG Remote Monitoring & Automatic Alarm Systems.",
    summary:
      "Continuous gas leak detection sensors tied to audible/visual alarms and automatic solenoid shutoff protection.",
    division: "lpg",
    image: "/images/feature-fire-safety.jpg",
    imageAlt: "Alarm control panel wired with automatic emergency shutoff monitoring",
    deliverables: [
      "Low-level LPG gas leak detector mounting (floor-level siting)",
      "Central gas detection control panel wiring and zone labeling",
      "Audible horn/strobe alarm and remote notification tie-in",
      "Automatic solenoid gas shutoff interlock programming",
      "Bump testing, sensor recalibration, and replacement",
    ],
    applications: ["Commercial Kitchens", "Residential Villas", "Basement Gas Rooms", "Hospitality Venues", "Industrial Facilities"],
    safetyChecks: [
      "Correct floor-level height placement for heavier-than-air LPG",
      "End-to-end alarm-to-solenoid trip response timing test",
      "Battery backup simulation during mains power loss",
      "Periodic detector sensitivity calibration checks",
    ],
  }),

  // =========================================================================
  // GAS APPLIANCES & KITCHEN SOLUTIONS (9)
  // =========================================================================
  buildService({
    slug: "lpg-gas-connections",
    title: "LPG Gas Connections.",
    summary:
      "Safe, code-compliant residential and commercial LPG connection hookups from central meter points or manifold regulators.",
    division: "appliances",
    image: "/images/about-kitchen-overlap.jpg",
    imageAlt: "Clean modern kitchen with safe LPG gas hob and oven connection",
    deliverables: [
      "New residential & commercial LPG connection hookups",
      "Meter-to-kitchen transition piping and shutoff valve fitting",
      "Certified braided flexible stainless hose coupling",
      "Pressure balance test and leak verification across all joints",
      "Disconnection and safe capping during kitchen renovations",
    ],
    applications: ["Apartments & Villas", "New Kitchen Handovers", "Restaurants & Cafes", "Outdoor BBQ Kitchens", "Staff Pantries"],
    safetyChecks: [
      "Dedicated shutoff valve positioned for rapid manual isolation",
      "Approved gas-grade sealant and flare/compression fittings",
      "Zero-leak electronic detector & bubble-test confirmation",
      "Regulator pressure matched strictly to connected appliance",
    ],
  }),
  buildService({
    slug: "gas-cookers",
    title: "Gas Cookers.",
    summary:
      "Professional installation, orifice conversion, flame balancing, and gas leak testing for freestanding domestic and commercial gas cookers.",
    division: "appliances",
    image: "/images/freestanding-gas-cooker-oven.jpg",
    imageAlt: "Freestanding 5-burner stainless-steel gas cooker and glass-door oven with clean blue LPG flames",
    deliverables: [
      "Freestanding 4-burner, 5-burner, and 6-burner gas cooker hookup",
      "LPG nozzle/injector conversion and air-shutter flame tuning",
      "Flexible gas hose replacement and anti-tip stability check",
      "Thermocouple, piezo ignition, and knob valve safety inspection",
    ],
    applications: ["Residential Homes", "Villas", "Shared Accommodations", "Cafes & Small Kitchens", "Catering Prep Areas"],
    safetyChecks: [
      "Crisp blue flame verification without yellow soot or lifting",
      "Flame-failure device (FFD) shutoff test on every burner",
      "Safe distance between flexible hose and hot rear oven exhaust",
      "Isolation valve reachability check next to the cooker",
    ],
  }),
  buildService({
    slug: "gas-hobs",
    title: "Gas Hobs.",
    summary:
      "Clean countertop fitting, braided flex coupling, and isolation valve installation for multi-burner gas hobs.",
    division: "appliances",
    image: "/images/feature-kitchen-hobs.jpg",
    imageAlt: "Stainless-steel multi-burner gas cooker and oven range with calibrated blue flame",
    deliverables: [
      "Countertop gas hob placement, sealing, and bracket clamping",
      "Low-pressure LPG supply hookup with brass isolation valve",
      "Burner cap alignment, spark electrode test, and flame balancing",
      "Old hob safe removal, line check, and replacement fitting",
    ],
    applications: ["Modern Apartments", "Family Villas", "Studio Kitchens", "Show Kitchens", "Hospitality Suites"],
    safetyChecks: [
      "Under-counter cabinet heat clearance & hose routing check",
      "Leak test on elbow connector, valve, and manifold entry",
      "Simmer stability test across all burners simultaneously",
      "Ignition spark consistency verification",
    ],
  }),
  buildService({
    slug: "built-in-gas-hobs",
    title: "Built-in Gas Hobs.",
    summary:
      "Flush cabinetry integration, concealed rigid-to-flexible pipe routing, and ignition safety verification for built-in glass and steel hobs.",
    division: "appliances",
    image: "/images/about-kitchen-overlap.jpg",
    imageAlt: "Luxury built-in black tempered glass 5-burner gas hob in Dubai villa",
    deliverables: [
      "Flush tempered-glass and stainless built-in hob integration",
      "Concealed cabinet gas line routing with dedicated shutoff access",
      "Twin-zone wok burner calibration and LPG injector fitting",
      "Joint leak testing before sealing countertop silicone perimeter",
    ],
    applications: ["Luxury Dubai Villas", "Contemporary Apartments", "Modular Kitchen Renovations", "Penthouse Kitchens", "Live Cooking Counters"],
    safetyChecks: [
      "Zero strain on rigid copper or stainless connection beneath hob",
      "Moisture/heat seal check around granite or quartz cutout",
      "Flame-failure safety valve response check on all rings",
      "Clear shutoff valve labeling inside adjacent cabinet",
    ],
  }),
  buildService({
    slug: "gas-ovens",
    title: "Gas Ovens.",
    summary:
      "Precision pressure regulation, ventilation checks, and thermal safety testing for standalone and range gas ovens.",
    division: "appliances",
    image: "/images/freestanding-gas-cooker-oven.jpg",
    imageAlt: "Clean blue burner flames on a freestanding 5-burner gas cooker and oven",
    deliverables: [
      "Standalone and heavy-duty commercial gas oven connection",
      "Thermostat accuracy, pilot burner, and flame calibration",
      "Exhaust flue clearance and fresh-air ventilation check",
      "Gas hose, regulator, and emergency valve installation",
    ],
    applications: ["Home Kitchens", "Bakeries", "Pastry Shops", "Restaurants", "Catering Facilities"],
    safetyChecks: [
      "Clean blue combustion flame on bottom bake and top grill burners",
      "Oven door gasket seal and thermal insulation inspection",
      "Safety thermocouple auto-cutoff verification",
      "Gas leak check along rear supply manifold and valve stem",
    ],
  }),
  buildService({
    slug: "built-in-ovens",
    title: "Built-in Ovens.",
    summary:
      "Seamless wall-cabinet gas oven connection with accessible emergency shutoff valve placement and burner calibration.",
    division: "appliances",
    image: "/images/about-kitchen-overlap.jpg",
    imageAlt: "Built-in stainless steel oven seamlessly integrated beneath built-in gas hob",
    deliverables: [
      "Wall-column and under-counter built-in oven gas connection",
      "Concealed rear routing protected from direct oven heat",
      "Dedicated side-cabinet isolation valve mounting",
      "Burner ignition, thermostat, and ventilation verification",
    ],
    applications: ["Modern Villa Kitchens", "High-Rise Apartments", "Custom Cabinetry Projects", "Kitchen Upgrades"],
    safetyChecks: [
      "Verification of manufacturer-specified cabinet ventilation gap",
      "Gas-tight flare connection inside accessible junction bay",
      "Simultaneous hob + oven pressure stability check",
      "Electronic leak test before final trim installation",
    ],
  }),
  buildService({
    slug: "commercial-kitchen-gas-systems",
    title: "Commercial Kitchen Gas Systems.",
    summary:
      "Heavy-duty manifold distribution, interlocked kitchen gas solenoids, and multi-station cooker hookups for restaurants and hotels.",
    division: "appliances",
    image: "/images/what-we-do-gas-cooker.jpg",
    imageAlt: "High-output blue flame commercial gas cooker burner system",
    deliverables: [
      "Complete stainless/steel commercial kitchen gas header design",
      "Quick-disconnect flexible hoses for wok ranges, fryers & ovens",
      "Hood exhaust and fire suppression interlocked solenoid valve",
      "Emergency mushroom knock-off push button at kitchen exit",
      "Pressure balancing across peak multi-burner cooking loads",
    ],
    applications: ["Restaurants & Lounges", "Hotel Banquet Kitchens", "Cloud Kitchens", "Bakeries", "Hospitality Catering"],
    safetyChecks: [
      "Emergency shutoff button trip test isolating full kitchen gas",
      "Interlock test with exhaust hood and suppression panel",
      "Oil-resistant flexible gas connector inspection",
      "Full pressure-hold leak audit before opening service",
    ],
  }),
  buildService({
    slug: "kitchen-gas-pipeline-installation",
    title: "Kitchen Gas Pipeline Installation.",
    summary:
      "Dedicated indoor copper and stainless-steel kitchen branch lines engineered for clean aesthetics and reliable pressure stability.",
    division: "appliances",
    image: "/images/funfact-regulators-sensors.jpg",
    imageAlt: "Precision indoor LPG gas pipeline regulation and isolation valves",
    deliverables: [
      "Meter-to-appliance copper/steel branch line installation",
      "Concealed wall-chased or neat surface-clipped routing",
      "Tees and drop-point valves for hob, oven, and freestanding cooker",
      "Pressure testing, sleeving, and leak certification support",
    ],
    applications: ["Villa Renovations", "New Apartments", "Commercial Kitchens", "Island Countertop Hobs", "Outdoor Kitchens"],
    safetyChecks: [
      "Protective conduit/sleeve on all embedded wall crossings",
      "Zero joints hidden inside unventilated inaccessible voids",
      "Pressure stability check under full appliance draw",
      "Clearly tagged isolation valve at every appliance drop",
    ],
  }),
  buildService({
    slug: "gas-appliance-installation-maintenance",
    title: "Gas Appliance Installation & Maintenance.",
    summary:
      "Routine burner servicing, regulator replacement, thermocouple checks, and pressure inspection for uninterrupted kitchen safety.",
    division: "appliances",
    image: "/images/freestanding-gas-cooker-oven.jpg",
    imageAlt: "Modern freestanding gas cooker and built-in oven maintained for safe LPG combustion",
    deliverables: [
      "Periodic cleaning and descaling of burner jets and caps",
      "Thermocouple, spark igniter, and control valve replacement",
      "Expired flexible gas hose and regulator replacement",
      "Odor/leak investigation and rapid fault rectification",
    ],
    applications: ["Residential Kitchens", "Property Management Portfolios", "Restaurants & Cafes", "Hotel Suites", "Food Courts"],
    safetyChecks: [
      "Flame color, lift, and soot inspection on every burner",
      "Leak detection around valves, joints, and regulators",
      "Hose manufacturing date & cracking inspection",
      "Emergency shutoff lever smooth operation check",
    ],
  }),

  // =========================================================================
  // FIRE SAFETY SERVICES (13)
  // =========================================================================
  buildService({
    slug: "conventional-addressable-fire-alarm-systems",
    title: "Conventional & Addressable Fire Alarm Systems.",
    summary:
      "Complete zone-based and intelligent loop fire alarm architecture designed for rapid early warning across UAE properties.",
    division: "fire-safety",
    image: "/images/feature-fire-safety.jpg",
    imageAlt: "Red addressable fire alarm control panel and loop wiring",
    deliverables: [
      "Zone and loop layout planning for commercial/residential sites",
      "Fire-rated cabling, conduit routing, and manual call points",
      "Sounder strobes, flashing beacons, and repeater panels",
      "Interface modules for gas shutoff, lifts, and HVAC shutdown",
    ],
    applications: ["Office Buildings", "Retail Spaces", "Warehouses", "Hotels & Restaurants", "Residential Towers"],
    safetyChecks: [
      "Loop continuity, earth-fault, and end-of-line resistor checks",
      "Audibility and visual strobe coverage verification",
      "Battery backup load calculation and discharge test",
      "Cause-and-effect matrix verification across zones",
    ],
  }),
  buildService({
    slug: "smoke-heat-detector-installation",
    title: "Smoke & Heat Detector Installation.",
    summary:
      "Optical smoke, rate-of-rise heat, and kitchen thermal detectors positioned accurately for ceilings, kitchens, and plant rooms.",
    division: "fire-safety",
    image: "/images/faq-smoke-detector.jpg",
    imageAlt: "Ceiling-mounted optical smoke and heat detector",
    deliverables: [
      "Optical smoke detector siting for corridors, offices & living areas",
      "Fixed-temperature and rate-of-rise heat detectors for kitchens",
      "Detector base wiring, addressing, and ceiling mounting",
      "Sensor cleaning, sensitivity verification, and replacement",
    ],
    applications: ["Commercial Kitchens", "Villas & Apartments", "Corridors & Lobbies", "Electrical Rooms", "Storage Areas"],
    safetyChecks: [
      "Proper spacing away from AC diffusers and ceiling obstructions",
      "Functional smoke/heat aerosol activation test per device",
      "Dust cap removal and clean chamber inspection",
      "Correct LED polling indicator confirmation",
    ],
  }),
  buildService({
    slug: "fire-alarm-control-panel-installation-programming",
    title: "Fire Alarm Control Panel Installation & Programming.",
    summary:
      "Central FACP mounting, loop addressing, cause-and-effect programming, and gas-shutoff interlock integration.",
    division: "fire-safety",
    image: "/images/feature-fire-safety.jpg",
    imageAlt: "Installed addressable fire alarm control panel with LED zone indicators",
    deliverables: [
      "Wall-mounted FACP enclosure installation and power termination",
      "Device addressing, zone naming, and floor-by-floor text labels",
      "Cause-and-effect relay programming for alarms & LPG shutoff",
      "Backup battery fitting, event log testing, and handover training",
    ],
    applications: ["Security Control Rooms", "Building Receptions", "Warehouses", "Restaurants", "Industrial Complexes"],
    safetyChecks: [
      "Mains-failure and battery-only standby operation test",
      "Fault, supervisory, and fire-alarm simulation checks",
      "Relay trip verification to solenoid gas valves",
      "Accurate printed zone map mounted beside panel",
    ],
  }),
  buildService({
    slug: "fire-alarm-testing-inspection-commissioning",
    title: "Fire Alarm Testing, Inspection & Commissioning.",
    summary:
      "End-to-end device functional tests, loop integrity checks, battery backup verification, and full handover commissioning.",
    division: "fire-safety",
    image: "/images/faq-smoke-detector.jpg",
    imageAlt: "Smoke detector inspection and fire alarm testing",
    deliverables: [
      "Device-by-device smoke, heat, and manual call point activation",
      "Sounder strobe and voice-evacuation intelligibility check",
      "Battery charger voltage and standby load testing",
      "Fault rectification punch list and commissioning report",
    ],
    applications: ["New Handovers", "Fit-Out Modifications", "Annual Audits", "Tenant Occupancy Checks"],
    safetyChecks: [
      "100% zone address accuracy against as-built drawings",
      "Zero active fault or disablement conditions at handover",
      "Emergency interface trip tests verified live",
      "Clear inspection tagging and service record updates",
    ],
  }),
  buildService({
    slug: "firefighting-system-design-installation",
    title: "Firefighting System Design & Installation.",
    summary:
      "Hydraulic engineering and installation of integrated water and clean-agent firefighting infrastructure.",
    division: "fire-safety",
    image: "/images/faq-sprinkler-suppression.jpg",
    imageAlt: "Overhead automatic firefighting sprinkler piping and valve head",
    deliverables: [
      "Integrated hydrant, hose reel, sprinkler & pump room planning",
      "Red-coated steel pipework fabrication, grooving & welding",
      "Zone control valves, flow switches, and tamper switches",
      "Hydrostatic pressure testing and commissioning handover",
    ],
    applications: ["Commercial Buildings", "Warehouses", "Parking Garages", "Hospitality Venues", "Industrial Plants"],
    safetyChecks: [
      "Hydrostatic pressure hold verification across risers & mains",
      "Pipe support bracing and seismic restraint checks",
      "Valve supervision wired directly to fire alarm panel",
      "Clear flow arrow and zone valve signage",
    ],
  }),
  buildService({
    slug: "fire-hydrant-system-installation-maintenance",
    title: "Fire Hydrant System Installation & Maintenance.",
    summary:
      "Internal and external landing valves, wet/dry risers, yard hydrants, and pressure maintenance servicing.",
    division: "fire-safety",
    image: "/images/feature-fire-safety.jpg",
    imageAlt: "Red firefighting riser pipeline with gate valve and pressure gauge",
    deliverables: [
      "Wet and dry riser main piping and landing valve cabinets",
      "External pillar hydrants and breeching inlet boxes",
      "Pressure gauge checks, gland repacking, and valve lubrication",
      "Flow and residual pressure testing for readiness",
    ],
    applications: ["High-Rise Towers", "Industrial Estates", "Shopping Areas", "Warehouses", "Villa Compounds"],
    safetyChecks: [
      "Unobstructed access and clear hydrant cabinet glass/latch",
      "Landing valve thread cap, washer, and coupling check",
      "Static & dynamic pressure gauge readings verified",
      "Breeching inlet non-return valve inspection",
    ],
  }),
  buildService({
    slug: "fire-hose-reel-system-installation-maintenance",
    title: "Fire Hose Reel System Installation & Maintenance.",
    summary:
      "Recessed and surface-mounted fire hose reel cabinets fitted, pressure-checked, and kept ready for immediate manual response.",
    division: "fire-safety",
    image: "/images/feature-fire-safety.jpg",
    imageAlt: "Firefighting water supply riser and shutoff valve assembly",
    deliverables: [
      "Swing-arm and fixed fire hose reel cabinet mounting",
      "High-pressure hose tubing, jet/spray nozzle & ball valve fitting",
      "Routine hose unrolling, leak check, and drum rewind servicing",
      "Cabinet door alignment, signage, and pressure verification",
    ],
    applications: ["Office Floors", "Residential Corridors", "Retail Stores", "Parking Basements", "Schools & Clinics"],
    safetyChecks: [
      "Nozzle spray/jet mode transition under live water pressure",
      "No hose kinks, brittleness, or gland drips at swivel hub",
      "Minimum unobstructed reach coverage across floor area",
      "Visible operating instruction decal on cabinet door",
    ],
  }),
  buildService({
    slug: "automatic-fire-sprinkler-systems",
    title: "Automatic Fire Sprinkler Systems.",
    summary:
      "Wet pipe, pre-action, and commercial kitchen sprinkler networks engineered for automated thermal activation.",
    division: "fire-safety",
    image: "/images/faq-sprinkler-suppression.jpg",
    imageAlt: "Automatic ceiling fire sprinkler head with red thermal bulb",
    deliverables: [
      "Pendent, upright, and sidewall sprinkler head layout & installation",
      "Distribution branch lines, alarm check valves, and zone drains",
      "Flow switch wiring to main fire alarm control panel",
      "Blockage checks, escutcheon alignment & head replacement",
    ],
    applications: ["Commercial Offices", "Warehouses", "Parking Decks", "Hotels & Malls", "Residential Towers"],
    safetyChecks: [
      "Correct temperature-rated thermal bulb selection per zone",
      "Minimum clearance maintained below deflector from storage",
      "Zero paint, dust buildup, or damage on sprinkler bulbs",
      "Zone drain and alarm check valve functional test",
    ],
  }),
  buildService({
    slug: "fire-pump-pump-room-installation-maintenance",
    title: "Fire Pump & Pump Room Installation and Maintenance.",
    summary:
      "Electric, diesel, and jockey fire pump sets, header manifolds, pressure controllers, and routine churn testing.",
    division: "fire-safety",
    image: "/images/funfact-regulators-sensors.jpg",
    imageAlt: "Pressure gauge manifold and valve control instrumentation",
    deliverables: [
      "Electric duty, diesel standby & jockey pump set installation",
      "Suction/discharge headers, NRVs, strainers & pressure gauges",
      "Automatic start/stop pressure controller panel setup",
      "Scheduled churn testing, battery checks, and seal servicing",
    ],
    applications: ["Commercial Towers", "Industrial Warehouses", "Hospitals & Schools", "Mixed-Use Developments"],
    safetyChecks: [
      "Cut-in/cut-out pressure settings verified on jockey & main pumps",
      "Diesel starter battery voltage and fuel tank level check",
      "Seal leakage, bearing temperature, and vibration inspection",
      "Auto-transfer simulation on simulated mains power loss",
    ],
  }),
  buildService({
    slug: "fire-extinguishers-supply-installation-servicing",
    title: "Fire Extinguishers Supply, Installation & Servicing.",
    summary:
      "CO2, dry chemical powder, foam, and wet-chemical Class K kitchen extinguishers supplied, mounted, and refilled.",
    division: "fire-safety",
    image: "/images/feature-fire-safety.jpg",
    imageAlt: "Fire safety equipment station with alarm panel and riser valves",
    deliverables: [
      "Right-class extinguisher selection (ABC Powder, CO2, Foam, Class K)",
      "Wall bracket mounting at accessible visible heights with signage",
      "Pressure gauge check, tamper seal verification & refilling",
      "Scheduled servicing and hydrostatic inspection scheduling",
    ],
    applications: ["Commercial Kitchens", "Offices & Shops", "Villas & Apartments", "Warehouses", "Vehicle Bays"],
    safetyChecks: [
      "Green-zone pressure gauge reading and intact safety pin",
      "Unblocked visibility and corrosion-free cylinder base",
      "Hose horn clear of debris or cracking",
      "Updated service tag date clearly attached",
    ],
  }),
  buildService({
    slug: "fire-suppression-systems-installation-maintenance",
    title: "Fire Suppression Systems Installation & Maintenance.",
    summary:
      "Kitchen hood wet-chemical suppression and clean-agent gas suppression systems for commercial kitchens and server rooms.",
    division: "fire-safety",
    image: "/images/faq-sprinkler-suppression.jpg",
    imageAlt: "Automatic suppression and thermal protection assembly",
    deliverables: [
      "Commercial kitchen hood wet-chemical nozzle & tank installation",
      "Clean-agent suppression for IT server & electrical rooms",
      "Fusible link / thermal detection and manual pull station setup",
      "Automatic LPG kitchen gas valve interlock integration",
    ],
    applications: ["Restaurant Hoods", "Hotel Kitchens", "Server & Data Rooms", "Switchgear Rooms", "Cloud Kitchens"],
    safetyChecks: [
      "Nozzle aim alignment toward cooking appliances & exhaust duct",
      "Manual release pull station clear access & safety pin check",
      "Gas shutoff trip verified upon simulated discharge trigger",
      "Cylinder pressure gauge and fusible link inspection",
    ],
  }),
  buildService({
    slug: "fire-safety-inspection-testing-certification-support",
    title: "Fire Safety Inspection, Testing & Certification Support.",
    summary:
      "Thorough system audits, defect rectification, and technical documentation support for building safety compliance.",
    division: "fire-safety",
    image: "/images/hero-lpg-engineer.jpg",
    imageAlt: "Safety inspection specialist reviewing system pressure and instrumentation",
    deliverables: [
      "Comprehensive walkthrough audit of alarm & firefighting assets",
      "Identification and prioritization of safety defects or faults",
      "Rectification of non-working detectors, valves, lights & gauges",
      "Structured inspection report and technical compliance documentation",
    ],
    applications: ["Commercial Fit-Outs", "Existing Buildings", "Restaurants & Hospitality", "Warehouses", "Pre-Handover Sites"],
    safetyChecks: [
      "Device functionality sample across all zones and floors",
      "Emergency exit path and signage visibility verification",
      "Integration check between LPG shutoff and fire alarm",
      "Actionable corrective maintenance checklist provided",
    ],
  }),
  buildService({
    slug: "fire-alarm-firefighting-system-amc",
    title: "Fire Alarm & Firefighting System AMC.",
    summary:
      "Scheduled Annual Maintenance Contracts covering preventive inspection, flow testing, sensor cleaning, and emergency callouts.",
    division: "fire-safety",
    image: "/images/feature-fire-safety.jpg",
    imageAlt: "Fire alarm control panel and riser piping maintained under AMC",
    deliverables: [
      "Quarterly/scheduled preventive visits for alarm & firefighting systems",
      "Smoke/heat detector cleaning and FACP battery backup testing",
      "Fire pump churn test, hydrant valve & hose reel pressure checks",
      "Extinguisher inspection tracking and priority fault response",
    ],
    applications: ["Commercial Buildings", "Residential Towers", "Restaurants & Hotels", "Industrial Warehouses", "Clinics & Schools"],
    safetyChecks: [
      "Full written checklist logged after every preventive visit",
      "Battery aging and supervisory fault trends tracked early",
      "Emergency contact dispatch protocol active for faults",
      "LPG gas-interlock shutoff tested during scheduled visits",
    ],
  }),
];

export function getServiceBySlug(slug: string): DetailedServiceItem | undefined {
  return ALL_SERVICES.find((s) => s.slug === slug);
}

export function getServicesByDivision(division: DivisionKey): DetailedServiceItem[] {
  return ALL_SERVICES.filter((s) => s.division === division);
}
