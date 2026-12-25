import type { PageDeepGuide } from "@/components/sections/DeepGuideSections";

export const LPG_DEEP_GUIDE: PageDeepGuide = {
  chapters: [
    {
      eyebrow: "CENTRAL LPG ENGINEERING GUIDE",
      title: "Designing dependable LPG central gas networks from storage to appliance drop",
      paragraphs: [
        "Liquefied Petroleum Gas (LPG) is heavier than air and stored under pressure as a liquid before vaporizing into usable fuel gas. Because of its physical properties, designing a central LPG distribution system requires careful attention to tank or manifold siting, cross-ventilation, safe drainage clearances, pipe diameter sizing, and multi-stage pressure reduction.",
        "Undersized pipelines create noticeable pressure drop whenever multiple burners operate simultaneously — leading to weak flames, unstable simmering, and pilot extinction in commercial kitchens or multi-floor residential buildings. Oversized or poorly regulated systems introduce unnecessary pressure stress onto appliance inlet valves. ISMO sizes every central LPG system against actual connected appliance loads so delivery pressure remains steady across both light domestic use and peak commercial cooking hours.",
        "Whether supplying a private villa compound via an above-ground or underground bulk storage tank or feeding a restaurant through a wall-mounted duty/standby cylinder manifold bank, our layouts prioritize safe access for refilling, straightforward emergency shutoff, and tidy corrosion-protected pipework routing.",
      ],
      bullets: [
        "Proper pipe sizing to prevent pressure starvation under peak multi-burner demand",
        "Dedicated duty/standby manifold headers with smooth automatic changeover",
        "Sleeved concrete wall and slab crossings guarding against mechanical abrasion",
        "Floor-level ventilation planning recognizing heavier-than-air LPG vapor behavior",
      ],
      callout: {
        title: "Two-Stage Pressure Regulation Explained",
        body: "First-stage regulators drop high tank/cylinder pressure to an intermediate line pressure for efficient piping runs. Second-stage regulators step pressure down precisely to match connected gas cookers, built-in hobs, and ovens.",
      },
    },
    {
      eyebrow: "MONITORING & AUTOMATIC SAFETY",
      title: "Tank level telemetry, leak sensors, and solenoid shutoff interlocks",
      paragraphs: [
        "Modern LPG installations go far beyond passive steel pipes and manual ball valves. Unexpected gas depletion disrupts restaurants and hotels during peak service, while undetected slow leaks inside enclosed plant rooms or beneath kitchen cabinetry create serious safety hazards.",
        "ISMO integrates calibrated LPG tank level sensors so facility managers can track reserve percentages continuously and arrange timely refilling before supply runs low. For active leak protection, low-level LPG gas detectors are mounted close to floor level — where heavier-than-air gas accumulates first — and wired to a dedicated gas detection control panel.",
        "Whenever gas concentration crosses the alarm threshold, the system triggers audible and visual warning strobes and de-energizes a normally closed emergency solenoid shutoff valve, isolating the gas supply automatically until the space is inspected and manually reset.",
      ],
      bullets: [
        "Real-time tank contents visibility preventing sudden commercial outages",
        "Floor-height LPG detector siting calibrated for rapid early response",
        "Fail-safe solenoid valves that close automatically on power loss or alarm",
        "Seamless relay tie-in to building fire alarm control panels (FACP)",
      ],
    },
    {
      eyebrow: "TESTING & PREVENTIVE MAINTENANCE",
      title: "Keeping regulators, valves, and LPG pipelines leak-free year-round",
      paragraphs: [
        "Rubber diaphragms inside pressure regulators, flexible braided pigtails, and valve gland seals age naturally over time — especially in warm outdoor UAE environments. Even a tight installation benefits from periodic inspection to catch weathered hoses, drifting outlet pressure, minor weeping at union joints, or stuck isolation handles before they escalate.",
        "During commissioning and scheduled servicing, ISMO conducts calibrated pressure-hold testing, electronic gas sniffing across every joint and valve stem, outlet mbar verification against connected appliance ratings, earthing continuity checks on bulk tanks, and live bump testing of leak detectors and solenoid shutoffs.",
      ],
      bullets: [
        "Pressure-hold zero-drop verification on new and repaired pipeline sections",
        "Periodic diaphragm creep checks on first- and second-stage regulators",
        "Inspection of copper/braided pigtails for kinks, heat wear, or cracking",
        "Operational testing of manual emergency valves and knock-off buttons",
      ],
      callout: {
        title: "Need Existing Pipeline Troubleshooting?",
        body: "Experiencing low flame pressure, regulator frosting, suspicious gas odor, or failing inspection checks? Contact +971 54 155 9695 for structured pressure testing and safe rectification.",
      },
    },
  ],
  table: {
    eyebrow: "TECHNICAL REFERENCE",
    title: "Key components of an engineered LPG central gas system",
    description:
      "Understanding how each core stage operates helps property owners evaluate system reliability and ongoing servicing needs.",
    headers: ["System Stage", "Core Hardware", "Primary Safety Function", "Maintenance Focus"],
    rows: [
      [
        "Bulk Storage / Supply",
        "LPG storage tank or cylinder manifold bank",
        "Safe pressurized fuel storage with relief valves & earthing",
        "Relief valve caps, corrosion coating, tank pad clearance",
      ],
      [
        "Changeover Header",
        "Duty/standby manifold & non-return pigtails",
        "Uninterrupted gas switchover without air ingress",
        "Pigtail aging, valve seals, cylinder restraint chains",
      ],
      [
        "Primary & Secondary Regulation",
        "Two-stage pressure regulators & OPSO valves",
        "Stabilizes outlet pressure & protects against over-pressure",
        "Outlet pressure drift, vent breather clearance, diaphragm wear",
      ],
      [
        "Distribution Pipeline",
        "Steel/copper piping, sleeves & isolation valves",
        "Delivers leak-tight fuel to meter boxes & kitchens",
        "Joint leak checks, paint integrity, valve handle mobility",
      ],
      [
        "Telemetry & Alarm",
        "Level sensors, leak detectors & solenoid valve",
        "Monitors reserve level & auto-isolates supply on leak",
        "Sensor calibration, bump test, solenoid trip timing",
      ],
    ],
  },
  checklist: {
    eyebrow: "COMMISSIONING & SAFETY CHECKLIST",
    title: "Essential checks before bringing any LPG pipeline live",
    description:
      "Every residential, hospitality, or industrial LPG installation follows disciplined inspection gates before live gas is released.",
    groups: [
      {
        title: "Mechanical & Siting Checks",
        items: [
          "Verify tank/manifold clearances, concrete pad integrity, and protective barriers",
          "Confirm unobstructed access for safe tanker filling or cylinder changeover",
          "Check cross-ventilation openings inside cylinder bays and meter cabinets",
          "Confirm pipe supports, wall sleeves, and external corrosion protection",
        ],
      },
      {
        title: "Pressure & Leak Testing",
        items: [
          "Isolate sensitive appliances and perform calibrated pneumatic pressure hold test",
          "Inspect every threaded, brazed, welded, and compression joint for bubbles/leaks",
          "Verify first- and second-stage regulator outlet pressure under static and load conditions",
          "Confirm zero creeping pressure rise when downstream valves are shut",
        ],
      },
      {
        title: "Controls & Emergency Readiness",
        items: [
          "Test low-level LPG leak detector trigger and audible/visual strobe response",
          "Verify automatic solenoid valve closure upon gas alarm or mains power interruption",
          "Test kitchen exit emergency knock-off push button isolation",
          "Confirm clear labeling of main shutoff valves and directional flow arrows",
        ],
      },
    ],
  },
  faqs: [
    {
      question: "How do I choose between a bulk LPG storage tank and a cylinder manifold bank?",
      answer:
        "Bulk LPG storage tanks are ideal for higher-consumption sites such as villa compounds, multi-unit towers, hotels, and continuous industrial heating where scheduled tanker refilling is preferred. Cylinder manifold banks work best for restaurants, cafes, individual villas, and sites with compact utility bays using automatic duty/standby cylinder changeover.",
    },
    {
      question: "Why is two-stage pressure regulation better than a single regulator?",
      answer:
        "Two-stage regulation separates bulk high-pressure reduction from final appliance delivery pressure. That drastically improves flame consistency across long pipe runs, reduces regulator freeze-up under heavy draw, and adds an extra safety barrier against over-pressure spikes reaching your cookers, hobs, and ovens.",
    },
    {
      question: "Where should LPG gas leak detectors be installed?",
      answer:
        "Because LPG vapor is heavier than air, it settles near the ground instead of rising to the ceiling. Leak detectors should therefore be mounted low near floor level (away from direct water splash, cooking grease, and strong air-conditioning draft paths) so they detect accumulating vapor immediately.",
    },
    {
      question: "Can existing LPG pipelines be tested if we suspect a minor leak or low pressure?",
      answer:
        "Yes. Our engineers isolate line sections, run calibrated pressure-drop testing, inspect regulators and flexible hoses, locate the exact joint or component at fault, perform safe rectification, and re-verify zero pressure loss prior to restoring service.",
    },
    {
      question: "What does LPG tank level sensor monitoring actually show?",
      answer:
        "Tank level sensors translate remaining bulk liquid percentage into a readable dial or remote digital monitoring display. Configurable low-level alert thresholds notify facility teams ahead of time so refilling is scheduled smoothly without unexpected gas interruptions.",
    },
  ],
  ctaEyebrow: "LPG ENGINEERING DESK",
  ctaTitle: "Plan a safe central LPG tank, manifold, or pipeline installation",
  ctaBody:
    "Speak with ISMO Gas Pipeline Installation and Maintenance at +971 54 155 9695 to arrange a technical site survey across Dubai or anywhere in the UAE.",
};
