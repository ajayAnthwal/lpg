import type { PageDeepGuide } from "@/components/sections/DeepGuideSections";

export const FIRE_SAFETY_DEEP_GUIDE: PageDeepGuide = {
  chapters: [
    {
      eyebrow: "FIRE DETECTION & ALARM ARCHITECTURE",
      title: "Choosing between conventional and addressable fire alarm systems",
      paragraphs: [
        "Early detection is the single most effective layer in protecting lives, kitchen operations, and building infrastructure. Conventional fire alarm systems group detectors and manual call points into shared wired zones, offering a practical and cost-effective solution for smaller retail units, compact offices, and single-level spaces where identifying the general area is sufficient.",
        "Addressable fire alarm systems assign a unique digital address to every smoke detector, heat detector, manual call point, interface module, and sounder strobe across an intelligent loop. When an alarm or fault triggers, the Fire Alarm Control Panel (FACP) displays the exact room, floor, and device description immediately — dramatically reducing investigation time and minimizing nuisance disruption in larger towers, hotels, warehouses, and hospitality venues.",
        "In facilities that also use LPG gas pipelines or commercial kitchens, our fire safety team programs cause-and-effect relay modules directly inside the FACP so that a confirmed alarm in a protected zone can simultaneously trip emergency solenoid gas shutoff valves, send supervisory alerts, and trigger audible/visual evacuation strobes.",
      ],
      bullets: [
        "Accurate smoke detector siting for corridors, offices, lobbies & living spaces",
        "Fixed-temperature and rate-of-rise heat detectors for smoky/hot commercial kitchens",
        "Intelligent FACP cause-and-effect programming linked to LPG gas shutoff relays",
        "Battery standby load calculation, loop integrity & commissioning verification",
      ],
      callout: {
        title: "Avoid False Alarms in Kitchens",
        body: "Standard optical smoke detectors mounted directly above cooking ranges trigger nuisance alarms from steam and cooking vapor. Kitchen spaces should use appropriately rated heat detectors coordinated with exhaust hood suppression.",
      },
    },
    {
      eyebrow: "HYDRAULIC FIREFIGHTING & PUMP ROOMS",
      title: "Hydrants, hose reels, automatic sprinklers & reliable fire pump readiness",
      paragraphs: [
        "When early detection calls for active fire control, hydraulic firefighting infrastructure delivers pressurized water immediately throughout the building. Wet and dry riser fire hydrant systems give trained responders high-volume landing valve outlets on every floor and external yard pillar hydrants around the perimeter. Swing-arm fire hose reel cabinets provide occupants with intuitive first-aid water jets for incipient Class A fires.",
        "Automatic fire sprinkler systems react directly to localized heat through temperature-rated glass thermal bulbs — discharging water only from the sprinkler heads directly above the fire rather than flooding the entire floor. Keeping those mains ready depends on a properly maintained fire pump room: an electric duty pump, a diesel standby pump covering mains power failure, and a jockey pump that maintains steady static pressure and compensates for minor seepage without cycling the main pump unnecessarily.",
      ],
      bullets: [
        "Internal landing valves, wet/dry risers, yard hydrants & breeching inlets",
        "Swing-arm fire hose reels pressure-checked for jet and spray operation",
        "Temperature-rated pendent, upright & sidewall automatic sprinkler heads",
        "Electric, diesel & jockey pump sets with calibrated cut-in/cut-out controllers",
      ],
    },
    {
      eyebrow: "SUPPRESSION, EXTINGUISHERS & ANNUAL AMC",
      title: "Specialized kitchen suppression, clean agents & preventive compliance",
      paragraphs: [
        "Water is never the right agent for high-temperature cooking oil fires or energized electrical switchgear. Commercial restaurants and hotel kitchens require wet-chemical Class K fire suppression systems mounted inside exhaust hoods and plenums, paired with portable Class K wet-chemical extinguishers and automatic LPG gas shutoff interlocks. IT server rooms and electrical panels rely on clean-agent fire suppression designed to extinguish rapidly without leaving damaging residue.",
        "Even the best-designed fire protection installation degrades if left unchecked. Dust settles inside optical smoke chambers, standby batteries lose capacity, hydrant gland seals weep, pressure gauges drift, and extinguisher cylinders pass service dates. ISMO's structured Annual Maintenance Contracts (AMC) combine scheduled preventive visits, live flow/alarm testing, pump churn runs, detector cleaning, and clear corrective action logs so buildings stay safe and audit-ready all year.",
      ],
      bullets: [
        "Commercial kitchen hood wet-chemical suppression interlocked with LPG supply",
        "Clean-agent gas suppression for server, telecom & electrical switchgear rooms",
        "ABC dry powder, CO2, foam & Class K wet-chemical extinguisher servicing",
        "Documented quarterly/scheduled AMC logs with priority fault callout support",
      ],
    },
  ],
  table: {
    eyebrow: "EXTINGUISHER & SUPPRESSION GUIDE",
    title: "Matching fire protection agents to the right hazard class",
    description:
      "Selecting the correct extinguisher or suppression system prevents escalation and avoids secondary damage to kitchens and sensitive equipment.",
    headers: ["Hazard Environment", "Fire Class", "Recommended Agent / System", "Key Service Check"],
    rows: [
      [
        "Commercial Kitchen Cooking Oils",
        "Class K / F (Grease & Oil)",
        "Wet-chemical hood suppression & Class K extinguisher",
        "Nozzle aim, fusible link & automatic gas shutoff trip",
      ],
      [
        "Electrical Panels & Server Rooms",
        "Energized Electrical",
        "CO2 extinguisher & clean-agent suppression",
        "Cylinder pressure, discharge nozzle & tamper seal",
      ],
      [
        "Offices, Corridors & Retail",
        "Class A / B / C (Mixed)",
        "ABC dry chemical powder, hose reels & sprinklers",
        "Pressure gauge green zone, clear access & hose check",
      ],
      [
        "Warehouses & Industrial Yards",
        "High-Fuel-Load Mixed",
        "Automatic sprinklers, fire hydrants & pump room",
        "Static/dynamic pressure, flow switch & pump churn test",
      ],
      [
        "LPG Tank & Manifold Bays",
        "Flammable Gas Risk",
        "Gas leak detection, emergency solenoid & dry powder",
        "Sensor bump test, unobstructed access & valve labeling",
      ],
    ],
  },
  checklist: {
    eyebrow: "ANNUAL AMC & INSPECTION READINESS",
    title: "Core preventive tasks performed during fire safety servicing",
    description:
      "Routine maintenance identifies minor faults early before they affect emergency readiness or building safety inspections.",
    groups: [
      {
        title: "Fire Alarm & Detection",
        items: [
          "Inspect FACP display for active faults, disablements, or ground warnings",
          "Clean dust from optical smoke chambers & test detector activation response",
          "Verify manual call points, sounder strobes, and repeater panels live",
          "Test standby battery bank voltage under simulated mains-power outage",
        ],
      },
      {
        title: "Hydrants, Sprinklers & Pumps",
        items: [
          "Verify static header pressure & valve open/closed tamper supervision",
          "Exercise hydrant landing valves, hose reel nozzles, and zone drain valves",
          "Check sprinkler heads for paint, dust buildup, damage, or blocked clearance",
          "Run electric, diesel & jockey pump churn tests and check starter batteries",
        ],
      },
      {
        title: "Suppression & Extinguishers",
        items: [
          "Confirm extinguishers are mounted cleanly with green pressure & valid tags",
          "Inspect kitchen hood suppression nozzles, manual pull station & tank gauge",
          "Verify live interlock shutting off LPG solenoid during alarm/suppression test",
          "Document completed checks and flag any components needing replacement",
        ],
      },
    ],
  },
  faqs: [
    {
      question: "Can ISMO service existing fire alarm and firefighting systems installed by another contractor?",
      answer:
        "Yes. We perform thorough condition audits on existing conventional or addressable fire alarm panels, smoke/heat detectors, hydrants, hose reels, sprinklers, pump rooms, and extinguishers — rectifying faults and taking over ongoing Fire Alarm & Firefighting System AMC.",
    },
    {
      question: "Why should commercial kitchens combine wet-chemical suppression with LPG gas shutoff?",
      answer:
        "When a high-temperature grease fire triggers the hood suppression system, continuing to feed LPG gas beneath the pan can cause re-ignition. Interlocking the suppression release panel with an emergency solenoid gas shutoff cuts fuel supply immediately so the wet-chemical agent cools and suppresses the fire safely.",
    },
    {
      question: "What is the difference between a smoke detector and a heat detector?",
      answer:
        "Optical smoke detectors sense airborne combustion particles rapidly and are ideal for corridors, offices, bedrooms, and lobbies. Heat detectors respond to high fixed temperatures or rapid temperature spikes (rate-of-rise), making them the right choice for kitchens, steamy areas, and dusty plant rooms where smoke sensors would false-alarm.",
    },
    {
      question: "Do fire pump rooms really need a jockey pump?",
      answer:
        "Yes. The jockey pump is a small pressure-maintenance pump that automatically compensates for tiny pressure fluctuations or minor weeping in large hydrant/sprinkler networks — preventing the much larger electric or diesel main fire pumps from cycling on unnecessarily.",
    },
    {
      question: "How do I request a Fire Safety inspection or AMC quotation?",
      answer:
        "Share your building type, emirate, approximate floor count or detector/extinguisher inventory via +971 54 155 9695, ismogaspipelineinstallationand@gmail.com, or our Contact page so our Fire Safety division can schedule a walkthrough.",
    },
  ],
  ctaEyebrow: "FIRE SAFETY DIVISION",
  ctaTitle: "Protect your property with reliable alarms, firefighting & AMC",
  ctaBody:
    "Schedule a comprehensive Fire Safety walkthrough, commissioning support visit, or Annual Maintenance Contract consultation across Dubai and the UAE.",
};
