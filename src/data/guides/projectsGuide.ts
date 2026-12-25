import type { PageDeepGuide } from "@/components/sections/DeepGuideSections";

export const PROJECTS_DEEP_GUIDE: PageDeepGuide = {
  chapters: [
    {
      eyebrow: "EXECUTION METHODOLOGY",
      title: "How ISMO delivers consistent outcomes across diverse UAE properties",
      paragraphs: [
        "Every project featured on this page reflects a representative deployment scope engineered around real site requirements in Dubai and across the UAE — never fabricated client counts, invented addresses, or placeholder reviews. From single-apartment built-in gas hob hookups to multi-building central LPG networks paired with addressable fire alarm systems, each scope follows the same disciplined sequence.",
        "First comes requirement alignment and physical site inspection: verifying tank or cylinder clearances, inspecting existing riser pressures, measuring kitchen appliance cutouts, checking exhaust hood layouts, and confirming fire detection zone boundaries. Second comes practical layout planning: sizing pipework so burners never starve during peak use, positioning brass isolation valves inside accessible cabinets, and mapping cause-and-effect interlocks between LPG solenoids and fire alarm panels.",
        "During installation, technicians maintain tidy routing, sleeve every slab or wall crossing, protect outdoor steel runs against corrosion, and label every valve and panel circuit clearly. Finally, structured testing confirms zero pressure drop, crisp blue combustion flames on every gas cooker and oven, live solenoid trip operation, and verified alarm/pump response.",
      ],
      bullets: [
        "Transparent representative scopes — zero invented names or fake statistics",
        "Consistent 6-stage delivery from initial consultation through AMC support",
        "Tight coordination between LPG engineering, kitchen appliances & fire safety",
        "Clear valve labeling and handover orientation for every client team",
      ],
      callout: {
        title: "Have a Custom Layout or Drawing?",
        body: "Share your villa kitchen layout, restaurant MEP drawing, or warehouse floor plan via ismogaspipelineinstallationand@gmail.com to receive a tailored execution scope.",
      },
    },
    {
      eyebrow: "RESIDENTIAL & HOSPITALITY FOCUS",
      title: "Balancing clean architectural aesthetics with everyday gas safety",
      paragraphs: [
        "Homeowners and hospitality designers expect safety infrastructure to feel effortless and visually clean. Nobody wants bulky exposed gas piping crossing tiled kitchen backsplashes or shutoff valves blocking drawers. Our installation crews coordinate early with cabinetry and fit-out teams so copper or steel gas drops align behind built-in gas hobs, freestanding 5-burner stainless-steel gas cookers, and built-in ovens cleanly.",
        "At the same time, accessibility is never sacrificed for aesthetics. Every emergency isolation valve sits inside a clearly marked, easy-to-reach adjacent cabinet or utility wall, flexible hoses stay shielded away from hot rear oven vents, and low-level LPG leak detectors guard enclosed lower zones silently.",
      ],
      bullets: [
        "Island hob and wall-oven pipe routing coordinated ahead of countertop sealing",
        "Neat outdoor meter boxes and restrained cylinder manifold enclosures",
        "Calibrated blue-flame tuning across wok burners, bake ovens & grill rings",
        "Smooth transition from commissioning to annual preventive servicing",
      ],
    },
  ],
  table: {
    eyebrow: "DELIVERABLES MATRIX",
    title: "Standard technical handover pack by project category",
    description:
      "Clear commissioning outputs help property owners, landlords, and facility teams operate and maintain every system confidently.",
    headers: ["Deployment Category", "Key Installed Assets", "Live Verification Test", "Handover Documentation"],
    rows: [
      [
        "Residential Kitchen Fit-Out",
        "LPG connection, cooker/hob/oven hookup, brass isolation valve",
        "Electronic leak test & simultaneous blue-flame burner check",
        "Valve location walkthrough & hose care guidance",
      ],
      [
        "Central LPG & Tank / Manifold",
        "Storage tank or manifold, 2-stage regulators, level sensor",
        "Calibrated zero-drop pressure hold & regulator mbar test",
        "Piping schematic, regulator setpoints & refill check guide",
      ],
      [
        "Commercial Restaurant Kitchen",
        "Sized header, quick-disconnect hoses, solenoid & knock-off",
        "Peak multi-burner pressure check & live interlock trip test",
        "Emergency shutoff map & staff isolation procedure",
      ],
      [
        "Fire Alarm & Detection",
        "FACP, optical smoke & heat detectors, call points, strobes",
        "Device-by-device activation & battery backup discharge test",
        "Zone address list & cause-and-effect test sheet",
      ],
      [
        "Firefighting & AMC Program",
        "Hydrants, hose reels, sprinklers, pump sets, extinguishers",
        "Hydrostatic/static pressure, flow switch & pump churn run",
        "Scheduled AMC inspection log & corrective action checklist",
      ],
    ],
  },
  checklist: {
    eyebrow: "PRE-HANDOVER QUALITY GATES",
    title: "Checks completed before closing any ISMO deployment",
    description:
      "Every residential, hospitality, commercial, and industrial job is signed off only after passing these core readiness checks.",
    groups: [
      {
        title: "Gas Integrity & Flame",
        items: [
          "Zero pressure drop confirmed across isolated newly installed line sections",
          "Every threaded, brazed, and flexible coupling checked with leak detector",
          "All gas cooker, hob & oven burners show clean, stable blue combustion",
          "Emergency shutoff valves operate smoothly and are labeled clearly",
        ],
      },
      {
        title: "Electrical & Controls",
        items: [
          "LPG leak detectors mounted at low floor height & bump-tested live",
          "Tank level sensors cross-checked against mechanical dial readings",
          "Solenoid valves close cleanly on alarm signal or power interruption",
          "FACP shows zero active fault or disablement conditions",
        ],
      },
      {
        title: "Site Cleanliness & Safety",
        items: [
          "Protective wall sleeves sealed cleanly & work areas wiped spotless",
          "Extinguishers, hose reels & hydrant cabinets left unobstructed",
          "Service tags updated with clear inspection date records",
          "Client briefed on routine care and +971 54 155 9695 support contact",
        ],
      },
    ],
  },
  faqs: [
    {
      question: "Are the project scopes shown on this page real case studies with customer stats?",
      answer:
        "No — we strictly avoid inventing client names, customer counts, reviews, or fabricated statistics. These 8 representative scopes illustrate the exact engineering workflows, challenges, solutions, included services, and deliverables ISMO executes across Dubai and the UAE.",
    },
    {
      question: "Can we combine LPG pipeline work and Fire Safety AMC under one enquiry?",
      answer:
        "Yes. Many restaurants, villa compounds, and commercial buildings bundle central LPG maintenance, kitchen appliance checks, and Fire Alarm & Firefighting System AMC with ISMO to simplify scheduling and ensure solenoid gas interlocks are tested together.",
    },
    {
      question: "Do you handle renovations where an existing kitchen is being upgraded?",
      answer:
        "Yes. We safely cap and disconnect old appliances during demolition, reroute concealed kitchen gas branch lines for new built-in hobs or freestanding cookers, and return after countertop installation for final hookup, pressure testing, and flame calibration.",
    },
  ],
  ctaEyebrow: "REQUEST SIMILAR SCOPE",
  ctaTitle: "Need a tailored scope for your villa, restaurant, or facility?",
  ctaBody:
    "Send your requirements to +971 54 155 9695 or ismogaspipelineinstallationand@gmail.com to arrange an on-site assessment anywhere in the UAE.",
};
