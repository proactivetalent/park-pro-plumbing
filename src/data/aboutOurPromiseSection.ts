/** Copy for `AboutOurPromiseToYouSection` — “Our Promise to You” wave band on `/about`. */
export type AboutPromiseItem = {
  title: string;
  description: string;
};

export const aboutOurPromiseSection = {
  heading: "Our Promise to You",
  intro:
    "We exist for the customer — and that is more than just a tagline. It is the foundation of everything we do.",
  items: [
    {
      title: "Superior Service",
      description:
        "Responsive communication, punctual arrivals, and meticulous workmanship on every project, regardless of size.",
    },
    {
      title: "Affordable Pricing",
      description:
        "Fair, competitive rates with no hidden fees. We believe quality plumbing should be accessible to every homeowner and business owner.",
    },
    {
      title: "Licensed & Insured Protection",
      description:
        "Full licensing and insurance for your peace of mind. You never have to worry about compliance or liability when we are on the job.",
    },
    {
      title: "Unmatched Specialization",
      description:
        "Access to unique plumbing and heating expertise that is difficult to find elsewhere in Brooklyn and NYC.",
    },
    {
      title: "Lasting Results",
      description:
        "Solutions engineered to stand up to the demands of New York City properties, from aging infrastructure to modern builds.",
    },
  ] as AboutPromiseItem[],
};
