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
  featured?: boolean;
  tag?: {
    label: string;
    variant: "terracotta" | "burgundy";
  };
  notes: string[];
  description: string;
  image: string;
  imageAlt: string;
}

export const BRANCHES: Record<BranchId, BranchInfo> = {
  setiabudi: {
    id: "setiabudi",
    name: "Gould Setiabudi",
    fullTitle: "Gould Coffee & Eatery: Setiabudi (Flagship)",
    shortName: "Setiabudi",
    badge: "Flagship, South Jakarta",
    building: "Prasasta Building",
    address:
      "Prasasta Building, Jl. Kawi Raya No. 37, Guntur, Setiabudi, Jakarta Selatan 12980",
    district: "Jakarta Selatan",
    hoursPrimary: "Daily 07:00 - 21:00 WIB",
    hoursShort: "Daily 07:00 - 21:00 WIB",
    vibe: "Two-story sunlit dining anchored by glazed terracotta bar tiles, a semi-outdoor garden courtyard, and an enclosed Private Meeting Room for 8-20 guests.",
    highlights: [
      "Two-story indoor dining",
      "Semi-outdoor garden courtyard",
      "Private meeting room (8-20 pax)",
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
      "Sample cafe interior with wood tables and warm lighting representing Gould Setiabudi",
    hasMeetingRoom: true,
  },
  benhil: {
    id: "benhil",
    name: "Gould Bendungan Hilir",
    fullTitle: "Gould Coffee & Eatery: Bendungan Hilir (Benhil)",
    shortName: "Benhil",
    badge: "One Benhil, Central Jakarta",
    building: "One Benhil (MBV Building)",
    address:
      "One Benhil (MBV Building), Jl. Bendungan Hilir No. 124, Tanah Abang, Jakarta Pusat 10210",
    district: "Jakarta Pusat",
    hoursPrimary: "Mon-Tue & Thu-Sun 08:00 - 22:00 WIB",
    hoursSecondary: "Wed 08:00 - 21:00 WIB",
    hoursShort: "08:00 - 22:00 WIB (Wed 21:00)",
    vibe: "Spacious single-floor indoor room with speckled terrazzo counters, walnut tables, and wall power outlets suited for weekday laptop sessions and evening dinners.",
    highlights: [
      "Modern minimalist indoor room",
      "Work-friendly seating with outlets",
      "Central Jakarta lunch and dinner",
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
      "Sample spacious walnut dining room representing Gould Bendungan Hilir",
    hasMeetingRoom: false,
  },
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "tiger-bomb",
    name: "Tiger Bomb",
    price: "IDR 48K",
    categories: ["Signature Bombs & Coffee"],
    featured: true,
    tag: {
      label: "Signature",
      variant: "terracotta",
    },
    notes: ["Double ristretto", "Orange cream"],
    description:
      "Double ristretto layered with house-made orange cream and fresh orange zest.",
    image:
      "https://images.unsplash.com/photo-1773798261911-a8c27cd9ddb4?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Sample iced espresso drink with orange cream representing Tiger Bomb",
  },
  {
    id: "canele-bomb",
    name: "Canelé Bomb",
    price: "IDR 55K",
    categories: ["Signature Bombs & Coffee", "Pastries & Sweets"],
    featured: true,
    tag: {
      label: "Best seller",
      variant: "terracotta",
    },
    notes: ["Chilled cream", "Caramelized canelé"],
    description:
      "Espresso poured over chilled cream and topped with a caramelized French canelé.",
    image:
      "https://images.unsplash.com/photo-1795516806316-ee25f42217bb?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Sample caramelized French canele pastry representing Canelé Bomb",
  },
  {
    id: "the-gould-standard",
    name: "The Gould Standard (House Benedict)",
    price: "IDR 85K",
    categories: ["All-Day Brunch & Mains"],
    featured: true,
    tag: {
      label: "Brunch classic",
      variant: "burgundy",
    },
    notes: ["Poached eggs", "Artisanal sourdough"],
    description:
      "Poached eggs, artisanal sourdough, hollandaise, and savory house toppings.",
    image:
      "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Sample poached eggs benedict on sourdough representing The Gould Standard",
  },
  {
    id: "lion-tamer",
    name: "Lion Tamer",
    price: "IDR 48K",
    categories: ["Signature Bombs & Coffee"],
    notes: ["Cinnamon orange", "Double ristretto"],
    description:
      "Double ristretto, cinnamon orange cream, and grated orange zest.",
    image:
      "https://images.unsplash.com/photo-1773798795857-15c230fd2e43?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Sample spiced citrus iced espresso representing Lion Tamer",
  },
  {
    id: "mont-blanc",
    name: "Mont Blanc",
    price: "IDR 50K",
    categories: ["Signature Bombs & Coffee"],
    notes: ["Filtered coffee", "Vanilla-citrus cream"],
    description:
      "Aromatic filtered coffee crowned with vanilla-citrus cream and cinnamon dust.",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Sample chilled coffee with cream topping representing Mont Blanc",
  },
  {
    id: "butchers-steak-sandwich",
    name: "The Butcher's Steak Sandwich",
    price: "IDR 150K",
    categories: ["All-Day Brunch & Mains"],
    notes: ["Seared steak", "Caramelized onions"],
    description:
      "Seared steak, caramelized onions, melted cheese, and herb dressing on toasted bread.",
    image:
      "https://images.unsplash.com/photo-1559054663-e8d23213f55c?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Sample toasted steak sandwich representing The Butcher's Steak Sandwich",
  },
  {
    id: "peri-peri-chicken",
    name: "Peri-Peri Chicken",
    price: "IDR 100K",
    categories: ["All-Day Brunch & Mains"],
    notes: ["Flame-grilled", "Half chicken"],
    description:
      "Flame-grilled marinated half chicken served with seasoned sides and house sauce.",
    image:
      "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Sample grilled half chicken plate representing Peri-Peri Chicken",
  },
  {
    id: "ny-strip-steak-frites",
    name: "NY Strip Steak Frites",
    price: "IDR 250K",
    categories: ["All-Day Brunch & Mains"],
    notes: ["NY strip", "Compound butter"],
    description:
      "Grilled New York strip steak paired with crispy shoestring fries and compound butter.",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Sample grilled strip steak with fries representing NY Strip Steak Frites",
  },
  {
    id: "gould-jam-doughnuts",
    name: "Gould Jam Doughnuts",
    price: "IDR 45K",
    categories: ["Pastries & Sweets"],
    notes: ["Warm brioche", "Berry jam"],
    description:
      "Warm sugar-dusted brioche doughnuts filled with house raspberry-strawberry jam.",
    image:
      "https://images.unsplash.com/photo-1543876604-b8ac0e7ded00?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Sample sugar-dusted jam doughnuts representing Gould Jam Doughnuts",
  },
];

export function buildBranchDefaultWhatsAppUrl(branchId: BranchId): string {
  const branch = BRANCHES[branchId];
  return `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(
    branch.defaultWaText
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
    `- Lokasi: ${branch.name} (${branch.building})`,
    `- Area: ${params.spaceType}`,
    `- Jumlah Tamu: ${params.pax}`,
    `- Tanggal & Jam: ${params.date} pukul ${params.time} WIB`,
  ];
  if (params.guestName?.trim()) {
    lines.push(`- Nama: ${params.guestName.trim()}`);
  }
  if (params.notes?.trim()) {
    lines.push(`- Catatan: ${params.notes.trim()}`);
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
  const text = `Halo ${branch.name}, saya ingin reservasi / pre-order:\n- 1x ${dishName} (${dishPrice})\n\nMohon info ketersediaannya hari ini.`;
  return `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
}

export function buildManagerFeedbackWhatsAppUrl(params: {
  branchId: BranchId;
  rating: number;
  topics: string[];
  tableNumber?: string;
  note: string;
}): string {
  const branch = BRANCHES[params.branchId];
  const lines = [
    `Halo Duty Manager ${branch.name}, saya ingin menyampaikan masukan langsung:`,
    `- Rating: ${params.rating}/5`,
  ];
  if (params.topics.length > 0) {
    lines.push(`- Topik: ${params.topics.join(", ")}`);
  }
  if (params.tableNumber?.trim()) {
    lines.push(`- Nomor Meja: ${params.tableNumber.trim()}`);
  }
  lines.push(`- Catatan: ${params.note.trim()}`);
  return `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
