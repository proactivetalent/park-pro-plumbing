/**
 * Core Plumbing Services — edit this file to update copy, images, and bullets.
 * Images live under /public (paths start with /).
 */
export type ConstructionServiceRow = {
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

export const constructionServices: ConstructionServiceRow[] = [
    {
        id: "rough-ins-new-construction",
        title: "Rough-Ins & New Construction",
        description:
            "Whether you are building new or renovating, the rough-in phase sets the foundation for everything that follows. Our team works closely with contractors, architects, and property owners to install plumbing systems with precision, ensuring everything is perfectly positioned before walls go up.",
        imageSrc: "/services/s7.png",
        imageAlt: "Plumber working on pipes under a sink",
        iconSrc: "/home/gridicon7.png",
        iconAlt: "Heating systems icon",
        listTitle: "Our Rough-In Services Include",
        listItems: ["New construction plumbing",
            "Renovation rough-ins",
            "Fixture rough-ins for kitchens and bathrooms",
            "Coordination with contractors and inspectors",
            "Code-compliant installations"],
    },
    {
        id: "fixture-installation-replacement",
        title: "Fixture Installation & Replacement",
        description:
            "From faucets to toilets to water heaters, proper fixture installation ensures optimal performance and longevity. We handle the installation and replacement of all plumbing fixtures with attention to detail and craftsmanship.",
        imageSrc: "/services/s8.png",
        imageAlt: "Plumber working on pipes under a sink",
        iconSrc: "/home/gridicon9.png",
        iconAlt: "Heating systems icon",
        listTitle: "Our Fixture Services Include",
        listItems: ["Sink and faucet installation",
            "Toilet installation and repair",
            "Water heater installation",
            "Shower and tub fixtures",
            "Commercial fixture replacement"],
    },
];
