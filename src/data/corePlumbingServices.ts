/**
 * Core Plumbing Services — edit this file to update copy, images, and bullets.
 * Images live under /public (paths start with /).
 */
export type CorePlumbingServiceRow = {
  /** Used as React key; keep unique and stable */
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  iconSrc: string;
  iconAlt: string;
  listTitle: string;
  listItems: string[];
};

export const corePlumbingServices: CorePlumbingServiceRow[] = [
  {
    id: "commercial-water",
    title: "Commercial Water Systems",
    description:
      "Your water system is the lifeline of your property. From the moment water enters your building to the moment it reaches your faucets, every component must function flawlessly. We install, repair, and maintain water mains and interior distribution lines to ensure consistent pressure, clean flow, and long-term reliability.",
    imageSrc: "/services/s1.png",
    imageAlt: "Plumber working on pipes under a sink",
    iconSrc: "/home/gridicon1.png",
    iconAlt: "Commercial water systems icon",
    listTitle: "Our Commercial Water Services Include",
    listItems: [
      "Water main installation and replacement",
      "Interior water distribution piping",
      "Pressure regulation and troubleshooting",
      "Leak detection and repair",
      "Water line upgrades for renovations",
    ],
  },
  {
    id: "copper-piping",
    title: "Copper Piping & Repiping",
    description:
      "Copper piping remains the preferred choice for durability, corrosion resistance, and long-term performance. At Park Pro Plumbing, we are true copper specialists, skilled in precision soldering, fitting, and large-scale repiping projects. Whether you are dealing with aging galvanized pipes or planning a full renovation, we deliver copper work that stands the test of time.",
    imageSrc: "/services/s2.png",
    imageAlt: "Copper pipes with valves on a wall",
    iconSrc: "/home/gridicon2.png",
    iconAlt: "Copper piping icon",
    listTitle: "Our Copper Services Include",
    listItems: [
      "Full and partial repiping",
      "Copper pipe installation for new construction",
      "Leak repair and pipe replacement",
      "Transition from outdated materials to copper",
      "Emergency copper pipe repair",
    ],
  },
  {
    id: "sanitary-waste",
    title: "Sanitary & Waste Lines",
    description:
      "Proper waste removal is essential for the health and safety of your property. Faulty sanitary lines can lead to backups, unpleasant odors, and costly damage. We specialize in the installation, repair, and maintenance of sanitary mains, fixture drains, and waste systems, ensuring proper slope, code compliance, and reliable performance.",
    imageSrc: "/services/s3.png",
    imageAlt: "Hands using pliers on a plumbing fixture",
    iconSrc: "/home/gridicon3.png",
    iconAlt: "Sanitary and waste lines icon",
    listTitle: "Our Sanitary Services Include",
    listItems: [
      "Sanitary main installation and replacement",
      "Fixture drain repairs",
      "Sewer line troubleshooting",
      "Drain cleaning and clearing",
      "Backflow prevention",
    ],
  },
  {
    id: "vent-systems",
    title: "Vent Systems",
    description:
      "A properly designed vent system is critical to any plumbing network. Vents balance air pressure, protect trap seals, and prevent hazardous sewer gases from entering your living or working space. Our team designs and installs code-compliant vent piping that integrates seamlessly with your sanitary system.",
    imageSrc: "/services/s4.png",
    imageAlt: "Building exterior with piping",
    iconSrc: "/home/gridicon4.png",
    iconAlt: "Vent systems icon",
    listTitle: "Our Vent Services Include",
    listItems: [
      "Vent system design and installation",
      "Vent stack repair and replacement",
      "Code violation corrections",
      "Vent additions for renovations",
      "Troubleshooting gurgling drains and slow drainage",
    ],
  },
  {
    id: "gas-piping",
    title: "Gas Piping",
    description:
      "Gas piping is high-stakes work that demands licensed professionals and meticulous attention to detail. Park Pro Plumbing is fully licensed to install, repair, and certify gas lines for stoves, boilers, water heaters, and commercial equipment. We prioritize leak-free connections and strict adherence to Con Edison and National Grid standards.",
    imageSrc: "/services/s5.png",
    imageAlt: "Yellow gas pipes with valves and gauge",
    iconSrc: "/home/gridicon5.png",
    iconAlt: "Gas piping icon",
    listTitle: "Our Gas Services Include",
    listItems: [
      "Gas line installation for new appliances",
      "Gas pipe repair and replacement",
      "Gas leak detection and emergency response",
      "Boiler and water heater gas connections",
      "Commercial gas piping for restaurants and businesses",
    ],
  },
];
