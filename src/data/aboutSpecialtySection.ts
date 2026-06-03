/** Copy for `AboutSpecializedSection` — edit here to update specialty list and closing line. */
export type AboutSpecialtyItem = {
  title: string;
  description: string;
};

export const aboutSpecialtySection = {
  heading: "Our areas of specialty include",
  items: [
    {
      title: "Interior Plumbing Systems",
      description:
        "From domestic water distribution to sanitary mains, vent stacks, and copper repiping, we handle the complete infrastructure inside your walls.",
    },
    {
      title: "Gas Piping",
      description:
        "Licensed and highly trained in high-pressure gas line installation, repair, and certification for stoves, boilers, water heaters, and commercial equipment.",
    },
    {
      title: "Heating Systems",
      description:
        "Unique expertise in boiler installations, radiator repairs, hydronic heating, and maintaining consistent warmth for commercial properties.",
    },
    {
      title: "Complex Repipes & Rough-Ins",
      description:
        "We work alongside contractors and property owners to execute large-scale repiping projects and new construction rough-ins with precision.",
    },
  ] as AboutSpecialtyItem[],
  closing:
    "No job is too simple or too complex for us to handle. If it involves plumbing or heating, we have the skills to deliver lasting, satisfactory results.",
};
