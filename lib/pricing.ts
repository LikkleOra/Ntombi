/* ============================================================
   Ntombi pricing — real ZAR numbers from the operating brief,
   mapped into the three-tier layout. Every value is a single
   editable constant; adjust here and the pricing section follows.
   ============================================================ */

export type Tier = {
  name: string;
  price: string; // monthly, in rands
  setup: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const TIERS: Tier[] = [
  {
    name: "Rescue",
    price: "R950",
    setup: "R1 500 setup · live in 48 hours",
    features: ["Voice + WhatsApp answering", "Up to 100 calls / month", "Message + booking capture"],
    cta: "Start with Rescue",
  },
  {
    name: "Receptionist",
    price: "R3 950",
    setup: "R4 500 setup · live in 14 days",
    features: [
      "Everything in Rescue",
      "Up to 250 calls / month",
      "Lead screening + escalation",
      "Calendar & CRM sync",
    ],
    cta: "Choose Receptionist",
    featured: true,
  },
  {
    name: "Front Desk",
    price: "R6 950",
    setup: "R7 500 setup · live in 14 days",
    features: [
      "Everything in Receptionist",
      "600 calls · multiple numbers",
      "Custom voice & scripts",
      "No-show recovery + monthly report",
    ],
    cta: "Talk to us",
  },
];
