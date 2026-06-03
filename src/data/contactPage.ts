/** Copy and contact details for the `/contact` page form section. */
export const contactPageInfo = {
  office: {
    line1: "123 Plumbers Way, Suite 500",
    line2: "Brooklyn, NY 11201",
  },
  email: "info@parkproplumbing.com",
  emergencyPhone: "(212) 555-1000",
  emergencyPhoneHref: "tel:+12125551000",
  emergencyNote:
    "Emergency services available 24 hours a day, 7 days a week. Call our main line for immediate assistance.",
  businessHours: {
    title: "Business Hours",
    rows: [
      { day: "Monday – Friday", hours: "8:00 AM – 6:00 PM" },
      { day: "Saturday", hours: "9:00 AM – 3:00 PM" },
      { day: "Sunday", hours: "Closed (Emergency Only)" },
    ],
  },
} as const;
