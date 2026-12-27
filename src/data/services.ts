import type { FeatureCardItem, ServiceDivisionCard } from "@/types";
import { getServicesByDivision } from "@/data/serviceDetails";

export const LPG_SERVICES = getServicesByDivision("lpg");
export const GAS_APPLIANCE_SERVICES = getServicesByDivision("appliances");
export const FIRE_SAFETY_SERVICES = getServicesByDivision("fire-safety");

export const HERO_SERVICE_CARDS: ServiceDivisionCard[] = [
  {
    id: "lpg-central",
    title: "LPG Central Gas Systems",
    description:
      "LPG central gas system installation, tank design, underground and riser piping, testing, commissioning, and ongoing maintenance across Dubai & UAE.",
    href: "/services/lpg-central-gas-system-design-installation-maintenance",
    iconName: "flame",
    division: "lpg",
  },
  {
    id: "lpg-pipelines",
    title: "LPG Pipelines & Manifolds",
    description:
      "Precision LPG gas pipeline installation, multi-cylinder manifolds, pressure regulators, tank level sensors, and automatic alarm monitoring.",
    href: "/services/lpg-gas-pipeline-installation-testing-maintenance",
    iconName: "gauge",
    division: "lpg",
  },
  {
    id: "gas-appliances",
    title: "Gas Cookers, Hobs & Ovens",
    description:
      "Dedicated LPG gas connections, freestanding gas cookers, built-in hobs, built-in ovens, and commercial kitchen gas pipeline solutions.",
    href: "/services/lpg-gas-connections",
    iconName: "utensils",
    division: "appliances",
  },
  {
    id: "fire-safety",
    title: "Fire Alarm & Firefighting",
    description:
      "Independent fire safety division handling addressable alarms, smoke detectors, hydrants, sprinklers, pump rooms, suppression, and AMC.",
    href: "/services/conventional-addressable-fire-alarm-systems",
    iconName: "shield",
    division: "fire-safety",
  },
];

export const FEATURE_CARDS: FeatureCardItem[] = [
  {
    number: "01",
    title: "Central LPG & Pipeline Engineering",
    description:
      "Complete central gas storage tanks, manifold banks, twin-stage pressure regulation, and automated leak telemetry.",
    image: "/images/funfact-regulators-sensors.jpg",
    imageAlt: "Twin-stage LPG pressure regulators, solenoid valve, and remote monitoring telemetry",
    href: "/lpg-solutions",
  },
  {
    number: "02",
    title: "Gas Cookers, Hobs & Kitchen Solutions",
    description:
      "Precision indoor kitchen gas piping and seamless hookups for freestanding 4/5/6-burner gas cookers, built-in hobs, built-in ovens, and commercial ranges.",
    image: "/images/feature-kitchen-hobs.jpg",
    imageAlt: "Stainless-steel multi-burner gas cooker and built-in oven in modern UAE kitchen",
    href: "/gas-appliances",
  },
  {
    number: "03",
    title: "Dedicated Fire Protection Division",
    description:
      "Addressable fire alarm panels, smoke/heat detection, hydrants, sprinklers, fire pump rooms, suppression, and AMC.",
    image: "/images/feature-fire-safety.jpg",
    imageAlt: "Addressable fire alarm control panel and sprinkler riser piping",
    href: "/fire-safety",
  },
];
