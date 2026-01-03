// App constants
export const APP_NAME = "Access Doctor";
export const APP_DESCRIPTION =
  "Access Doctor is a UK-based online doctor and pharmacy service that offers free delivery.";

// Navigation items
export const NAV_ITEMS = [
  { label: "Treatments", href: "/treatments" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Who we are", href: "/who-we-are" },
  { label: "Help Centre", href: "/help-centre" },
] as const;

// Footer links
export const FOOTER_LINKS = {
  information: [
    { label: "Pharmacy Opening Times", href: "#" },
    { label: "Help Centre", href: "/help-centre" },
    { label: "Delivery Information", href: "#" },
    { label: "Regulation", href: "#" },
    { label: "Secure Payment", href: "#" },
    { label: "Blog", href: "#" },
  ],
  account: [
    { label: "My Account", href: "/my-account" },
    { label: "A-Z Treatments", href: "/treatments" },
    { label: "Cookie Policy", href: "#" },
    { label: "Terms and Conditions", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
} as const;

// Company info
export const COMPANY_INFO = {
  name: "Access Doctor",
  address: "Unit 1, 223 East India Dock Road, London E14 0ED",
  companyNumber: "11547747",
  registeredPharmacy: "9011198",
  supportHours: "Monday to Friday 9:00am - 5:00pm",
} as const;

