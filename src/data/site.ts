import type { NavItem } from "@/types";

export const SITE_INFO = {
  companyName: "ISMO Gas Pipeline Installation and Maintenance",
  shortName: "ISMO",
  tagline: "LPG Gas Connections, Gas Cookers, Ovens & Fire Safety",
  region: "UAE / Dubai",
  coverageLabel: "Dubai & Across the UAE",
  email: "ismogaspipelineinstallationand@gmail.com",
  phone: "+971 54 155 9695",
  phoneHref: "tel:+971541559695",
  emailHref: "mailto:ismogaspipelineinstallationand@gmail.com",
  whatsappHref: "https://wa.me/971541559695?text=Hello%20ISMO%2C%20I%20would%20like%20to%20enquire%20about%20LPG%20gas%20connection%2C%20gas%20cooker%2Foven%20or%20fire%20safety%20services.",
};

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "LPG Solutions",
    href: "/lpg-solutions",
    children: [
      {
        label: "Central Gas Systems",
        href: "/lpg-solutions#central-gas",
        description: "Design, installation & maintenance",
      },
      {
        label: "Storage Tanks & Manifolds",
        href: "/lpg-solutions#tanks-manifolds",
        description: "Supply, cylinder banks & changeover",
      },
      {
        label: "Pipelines, Regulators & Sensors",
        href: "/lpg-solutions#monitoring",
        description: "Testing, valves & remote telemetry",
      },
    ],
  },
  {
    label: "Gas Appliances",
    href: "/gas-appliances",
    children: [
      {
        label: "Gas Cookers & Built-in Hobs",
        href: "/gas-appliances#cookers-hobs",
        description: "Residential & commercial hookups",
      },
      {
        label: "Gas Ovens & Built-in Ovens",
        href: "/gas-appliances#ovens",
        description: "Safe calibration & fitting",
      },
      {
        label: "Commercial Kitchen Gas Systems",
        href: "/gas-appliances#commercial-kitchens",
        description: "Kitchen gas pipelines & maintenance",
      },
    ],
  },
  {
    label: "Fire Safety",
    href: "/fire-safety",
    children: [
      {
        label: "Fire Alarm & Detection",
        href: "/fire-safety#fire-alarm",
        description: "Addressable panels, smoke & heat",
      },
      {
        label: "Hydrants, Hose Reels & Sprinklers",
        href: "/fire-safety#firefighting",
        description: "Pump rooms & suppression systems",
      },
      {
        label: "Testing, Certification & AMC",
        href: "/fire-safety#amc",
        description: "Extinguishers, inspection & AMC",
      },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_SERVICE_LINKS = [
  { label: "LPG Gas Solutions", href: "/lpg-solutions" },
  { label: "Gas Appliances & Kitchens", href: "/gas-appliances" },
  { label: "Fire Alarm & Firefighting", href: "/fire-safety" },
  { label: "Free Site Assessment", href: "/contact" },
];
