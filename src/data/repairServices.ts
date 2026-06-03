/**
 * Core Plumbing Services — edit this file to update copy, images, and bullets.
 * Images live under /public (paths start with /).
 */
export type RepairServiceRow = {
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

export const repairServices: RepairServiceRow[] = [
    {
        id: "heating-systems",
        title: "Heating Systems",
        description:
            "We bring unique heating expertise that is difficult to find in most areas of Brooklyn and throughout New York City. From steam boilers to hydronic systems, we ensure your property stays warm, efficient, and compliant with local codes.",
        imageSrc: "/services/s9.png",
        imageAlt: "Plumber working on pipes under a sink",
        iconSrc: "/home/gridicon8.png",
        iconAlt: "Heating systems icon",
        listTitle: "Our Heating Services Include",
        listItems: ["Boiler installation and replacement", "Radiator repairs and replacements", "Hydronic heating systems", "Thermostat installation and upgrades", "Heating system troubleshooting", "Zone valve repairs"],
    },
];
