import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaXRay,
} from "react-icons/fa";

export const socialLinks = [
  {
    icon: FaGithub,
    href: "https://TrueKinspection.com",
    label: "GitHub",
  },
  {
    icon: FaLinkedin,
    href: "https://TrueKinspection.com",
    label: "LinkedIn",
  },
  {
    icon: FaFacebook,
    href: "https://TrueKinspection.com",
    label: "Facebook",
  },
  {
    icon: FaInstagram,
    href: "https://TrueKinspection.com",
    label: "Instagram",
  },
  { icon: FaXRay, href: "https://TrueKinspection.com", label: "Twitter" },
];

/**
 * Report price shown on the site. Set NEXT_PUBLIC_REPORT_PRICE in .env
 * (e.g. "59.00"). Stripe Payment Link amount is configured in the Stripe
 * Dashboard — keep them in sync.
 */
export const REPORT_PRICE = process.env.NEXT_PUBLIC_REPORT_PRICE ?? "69.00";
export const REPORT_PRICE_DISPLAY = `$${REPORT_PRICE}`;
export const REPORT_PRICE_CENTS = Math.round(parseFloat(REPORT_PRICE) * 100);
export const REPORT_CURRENCY = "usd";

export const pricing = [
  {
    id: "10201",
    plan: "Our Plan",
    price: REPORT_PRICE_DISPLAY,
    features: [
      "1 Vehicle Report",
      "Vehicle Specification",
      "DMV Title History",
      "Safety Recall Status",
      "Online Listing History",
      "Junk & Salvage Information",
      "Accident Information",
    ],
  },
];
