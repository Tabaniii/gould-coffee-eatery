export type BranchId = "setiabudi" | "benhil";

export interface BranchInfo {
  id: BranchId;
  name: string;
  fullTitle: string;
  shortName: string;
  badge: string;
  building: string;
  address: string;
  district: string;
  hoursPrimary: string;
  hoursSecondary?: string;
  hoursShort: string;
  vibe: string;
  highlights: string[];
  whatsappDisplay: string;
  whatsappNumber: string;
  defaultWaText: string;
  mapsUrl: string;
  googleReviewUrl: string;
  gofoodUrl: string;
  grabfoodUrl: string;
  image: string;
  imageAlt: string;
  hasMeetingRoom: boolean;
}

export type MenuCategory =
  | "All Signatures"
  | "Signature Bombs & Coffee"
  | "All-Day Brunch & Mains"
  | "Pastries & Sweets";

export const MENU_CATEGORIES: MenuCategory[] = [
  "All Signatures",
  "Signature Bombs & Coffee",
  "All-Day Brunch & Mains",
  "Pastries & Sweets",
];

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  categories: Exclude<MenuCategory, "All Signatures">[];
  tag?: {
    label: string;
    variant: "terracotta" | "burgundy" | "gold";
  };
  notes: string[];
  description: string;
  image: string;
  imageAlt: string;
}

export interface GuestReview {
  id: string;
  guest: string;
  role: string;
  branchLabel: string;
  dishMention: string;
  quote: string;
  rating: number;
}

export const BRANCHES: Record<BranchId, BranchInfo> = {
  setiabudi: {
    id: "setiabudi",
    name: "Gould Setiabudi",
    fullTitle: "Gould Coffee & Eatery — Setiabudi (Flagship)",
    shortName: "Setiabudi",
    badge: "Flagship • South Jakarta",
    building: "Prasasta Building",
    address:
      "Prasasta Building, Jl. Kawi Raya No. 37, Guntur, Setiabudi, Jakarta Selatan 12980",
    district: "Jakarta Selatan",
    hoursPrimary: "Daily 07:00 – 21:00 WIB",
    hoursShort: "Daily 07:00 – 21:00 WIB",
    vibe: "Two-story sunlit dining anchored by glazed terracotta bar tiles, a lush semi-outdoor garden courtyard, and an enclosed Private Meeting Room for 8–20 guests.",
    highlights: [
      "2-Story Indoor",
      "Lush Semi-Outdoor Garden",
      "Private Meeting Room (8–20 pax)",
    ],
    whatsappDisplay: "0878-5684-9947",
    whatsappNumber: "6287856849947",
    defaultWaText:
      "Halo Gould Setiabudi, saya ingin reservasi meja...",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gould+Coffee+%26+Eatery+Setiabudi",
    googleReviewUrl:
      "https://www.google.com/maps/search/?api=1&query=Gould+Coffee+%26+Eatery+Setiabudi",
    gofoodUrl:
      "https://gofood.co.id/en/search?q=Gould%20Coffee%20Setiabudi",
    grabfoodUrl:
      "https://food.grab.com/id/en/restaurants?search=Gould%20Coffee%20Setiabudi",
    image:
      "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Warm wood tables, hanging greenery, and golden-hour light inside Gould Setiabudi Flagship",
    hasMeetingRoom: true,
  },
  benhil: {
    id: "benhil",
    name: "Gould Bendungan Hilir",
    fullTitle: "Gould Coffee & Eatery — Bendungan Hilir (Benhil)",
    shortName: "Benhil",
    badge: "One Benhil • Central Jakarta",
    building: "One Benhil (MBV Building)",
    address:
      "One Benhil (MBV Building), Jl. Bendungan Hilir No. 124, Tanah Abang, Jakarta Pusat 10210",
    district: "Jakarta Pusat",
    hoursPrimary: "Mon–Tue & Thu–Sun 08:00 – 22:00 WIB",
    hoursSecondary: "Wed 08:00 – 21:00 WIB",
    hoursShort: "08:00 – 22:00 WIB (Wed 21:00)",
    vibe: "Spacious modern minimalist indoor room with speckled terrazzo surfaces, dark walnut accents, and abundant power outlets—whether it's getting work done or catching up with friends.",
    highlights: [
      "Spacious Modern Minimalist Indoor",
      "WFC-Friendly Seating",
      "Central Jakarta Lunch & Dinner Hub",
    ],
    whatsappDisplay: "0877-8575-5579",
    whatsappNumber: "6287785755579",
    defaultWaText:
      "Halo Gould Benhil, saya ingin reservasi meja...",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gould+Coffee+%26+Eatery+Benhil",
    googleReviewUrl:
      "https://www.google.com/maps/search/?api=1&query=Gould+Coffee+%26+Eatery+Benhil",
    gofoodUrl:
      "https://gofood.co.id/en/search?q=Gould%20Coffee%20Benhil",
    grabfoodUrl:
      "https://food.grab.com/id/en/restaurants?search=Gould%20Coffee%20Bendungan%20Hilir",
    image:
      "https://images.unsplash.com/photo-1553487164-47dd19cf0a72?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Spacious minimalist walnut and oak WFC dining room at Gould Bendungan Hilir",
    hasMeetingRoom: false,
  },
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "tiger-bomb",
    name: "Tiger Bomb",
    price: "IDR 48K",
    categories: ["Signature Bombs & Coffee"],
    tag: {
      label: "Signature",
      variant: "terracotta",
    },
    notes: ["Double Ristretto", "Orange Cream"],
    description:
      "Double ristretto layered with house-made orange cream & fresh orange zest.",
    image:
      "https://images.unsplash.com/photo-1773798261911-a8c27cd9ddb4?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Tiger Bomb double ristretto topped with velvety house-made orange cream and citrus slice",
  },
  {
    id: "canele-bomb",
    name: "Canelé Bomb",
    price: "IDR 55K",
    categories: ["Signature Bombs & Coffee", "Pastries & Sweets"],
    tag: {
      label: "Best Seller",
      variant: "terracotta",
    },
    notes: ["Chilled Cream", "Caramelized Canelé"],
    description:
      "Sweet, bitter, cold, and dangerously good; espresso poured over chilled cream topped with caramelized canelé.",
    image:
      "https://images.unsplash.com/photo-1795516806316-ee25f42217bb?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Caramelized French canelé pastry paired with Gould's chilled Canelé Bomb espresso",
  },
  {
    id: "lion-tamer",
    name: "Lion Tamer",
    price: "IDR 48K",
    categories: ["Signature Bombs & Coffee"],
    tag: {
      label: "Spiced Citrus",
      variant: "burgundy",
    },
    notes: ["Cinnamon Orange", "Double Ristretto"],
    description:
      "Double ristretto, cinnamon orange cream, and grated orange zest.",
    image:
      "https://images.unsplash.com/photo-1773798795857-15c230fd2e43?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Lion Tamer iced espresso with warm cinnamon orange cream and dried citrus garnish",
  },
  {
    id: "mont-blanc",
    name: "Mont Blanc",
    price: "IDR 50K",
    categories: ["Signature Bombs & Coffee"],
    tag: {
      label: "Aromatic Pour",
      variant: "gold",
    },
    notes: ["Filtered Coffee", "Vanilla-Citrus Cream"],
    description:
      "Aromatic filtered/light coffee crowned with silky vanilla-citrus cream and cinnamon dust.",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Mont Blanc chilled aromatic coffee crowned with vanilla-citrus cream and cinnamon dust",
  },
  {
    id: "the-gould-standard",
    name: "The Gould Standard (House Benedict)",
    price: "IDR 85K",
    categories: ["All-Day Brunch & Mains"],
    tag: {
      label: "Brunch Classic",
      variant: "terracotta",
    },
    notes: ["Poached Eggs", "Artisanal Sourdough"],
    description:
      "Poached eggs, artisanal sourdough, hollandaise, and savory house toppings.",
    image:
      "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "The Gould Standard House Benedict with poached eggs and golden hollandaise on sourdough",
  },
  {
    id: "butchers-steak-sandwich",
    name: "The Butcher's Steak Sandwich",
    price: "IDR 150K",
    categories: ["All-Day Brunch & Mains"],
    tag: {
      label: "Lunch Favorite",
      variant: "burgundy",
    },
    notes: ["Seared Steak", "Caramelized Onions"],
    description:
      "Juicy seared steak, caramelized onions, melted cheese, and herb dressing on toasted bread.",
    image:
      "https://images.unsplash.com/photo-1559054663-e8d23213f55c?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "The Butcher's Steak Sandwich layered with seared beef, melted cheese, and herb dressing",
  },
  {
    id: "peri-peri-chicken",
    name: "Peri-Peri Chicken",
    price: "IDR 100K",
    categories: ["All-Day Brunch & Mains"],
    notes: ["Flame-Grilled", "Half Chicken"],
    description:
      "Flame-grilled marinated half chicken served with seasoned sides & house sauce.",
    image:
      "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Flame-grilled marinated Peri-Peri Chicken plated with seasoned sides and house sauce",
  },
  {
    id: "ny-strip-steak-frites",
    name: "NY Strip Steak Frites",
    price: "IDR 250K",
    categories: ["All-Day Brunch & Mains"],
    tag: {
      label: "Chef's Cut",
      variant: "burgundy",
    },
    notes: ["NY Strip", "Compound Butter"],
    description:
      "Grilled New York strip steak paired with crispy shoestring fries and compound butter.",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Grilled NY Strip Steak Frites served with compound butter and shoestring fries",
  },
  {
    id: "gould-jam-doughnuts",
    name: "Gould Jam Doughnuts",
    price: "IDR 45K",
    categories: ["Pastries & Sweets"],
    tag: {
      label: "House Favorite",
      variant: "terracotta",
    },
    notes: ["Warm Brioche", "Berry Jam"],
    description:
      "Warm sugar-dusted Melbourne-style brioche doughnuts filled with house raspberry-strawberry jam.",
    image:
      "https://images.unsplash.com/photo-1543876604-b8ac0e7ded00?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Warm sugar-dusted Melbourne-style Gould Jam Doughnuts filled with house berry jam",
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "review-1",
    guest: "Nadya Kusuma",
    role: "Product Designer • Weekend Brunch Regular",
    branchLabel: "Gould Setiabudi",
    dishMention: "Canelé Bomb & House Benedict",
    quote:
      "Sweet, bitter, cold, and dangerously good—the Canelé Bomb genuinely lives up to its reputation. Sitting by the terracotta bar and garden courtyard in Setiabudi feels straight out of Melbourne.",
    rating: 5,
  },
  {
    id: "review-2",
    guest: "Raka Pradipta",
    role: "Engineering Lead • Remote WFC Team",
    branchLabel: "Gould Benhil",
    dishMention: "Tiger Bomb & Steak Sandwich",
    quote:
      "Whether it's getting work done or catching up with friends, One Benhil nails the balance. Outlets along the walnut tables, steady Wi-Fi, and a serious kitchen behind The Butcher's Steak Sandwich.",
    rating: 5,
  },
  {
    id: "review-3",
    guest: "Clarissa Wijaya",
    role: "Brand Partnerships Manager",
    branchLabel: "Setiabudi Private Room",
    dishMention: "Meeting Room (14 Pax) & Jam Doughnuts",
    quote:
      "Booked the Setiabudi private room via WhatsApp for a half-day client workshop. Calm acoustics, attentive coffee service, and warm Gould Jam Doughnuts mid-session won the whole team over.",
    rating: 5,
  },
];

export function buildBranchDefaultWhatsAppUrl(branchId: BranchId): string {
  const branch = BRANCHES[branchId];
  return `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(
    branch.defaultWaText
  )}`;
}

export function buildQuickBranchWhatsAppUrl(
  branchId: BranchId,
  customPrompt?: string
): string {
  const branch = BRANCHES[branchId];
  const text = customPrompt ?? branch.defaultWaText;
  return `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
}

export function buildReservationWhatsAppUrl(params: {
  branchId: BranchId;
  spaceType: string;
  pax: string;
  date: string;
  time: string;
  guestName?: string;
  notes?: string;
}): string {
  const branch = BRANCHES[params.branchId];
  const lines = [
    `Halo ${branch.name}, saya ingin reservasi meja:`,
    `• Lokasi: ${branch.name} (${branch.building})`,
    `• Area: ${params.spaceType}`,
    `• Jumlah Tamu: ${params.pax}`,
    `• Tanggal & Jam: ${params.date} pukul ${params.time} WIB`,
  ];
  if (params.guestName?.trim()) {
    lines.push(`• Nama: ${params.guestName.trim()}`);
  }
  if (params.notes?.trim()) {
    lines.push(`• Catatan: ${params.notes.trim()}`);
  }
  lines.push("Mohon konfirmasi ketersediaannya. Terima kasih!");

  return `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function buildDishPreOrderWhatsAppUrl(
  branchId: BranchId,
  dishName: string,
  dishPrice: string
): string {
  const branch = BRANCHES[branchId];
  const text = `Halo ${branch.name}, saya ingin reservasi / pre-order:\n• 1x ${dishName} (${dishPrice})\n\nMohon info ketersediaannya hari ini.`;
  return `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
}
