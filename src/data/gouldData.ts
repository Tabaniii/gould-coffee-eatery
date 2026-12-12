export type BranchId = "setiabudi" | "benhil";

export interface BranchInfo {
  id: BranchId;
  name: string;
  shortName: string;
  badge: string;
  building: string;
  address: string;
  district: string;
  hoursPrimary: string;
  hoursSecondary?: string;
  hoursShort: string;
  vibe: string;
  capacityNote: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  mapsUrl: string;
  googleReviewUrl: string;
  gofoodUrl: string;
  grabfoodUrl: string;
  image: string;
  imageAlt: string;
  facilities: string[];
  hasMeetingRoom: boolean;
}

export type MenuCategory =
  | "All Favorites"
  | "Coffee & Bombs"
  | "All-Day Brunch"
  | "Melbourne Mains"
  | "Pastries & Sweets";

export const MENU_CATEGORIES: MenuCategory[] = [
  "All Favorites",
  "Coffee & Bombs",
  "All-Day Brunch",
  "Melbourne Mains",
  "Pastries & Sweets",
];

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  categories: Exclude<MenuCategory, "All Favorites">[];
  badge?: {
    label: string;
    tone: "flamingo" | "sage" | "oak";
  };
  vibeTags: string[];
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
    shortName: "Setiabudi",
    badge: "Flagship • Guntur",
    building: "Prasasta Building",
    address:
      "Prasasta Building, Jl. Kawi Raya No. 37, Guntur, Setiabudi, Jakarta Selatan 12980",
    district: "Jakarta Selatan",
    hoursPrimary: "Open Daily • 07.00 – 21.00 WIB",
    hoursShort: "Daily 07.00–21.00",
    vibe: "Warm 2-story indoor dining, lush plant-filled semi-outdoor & outdoor courtyard, plus a private Meeting Room (8–20 pax).",
    capacityNote: "2-Story Indoor + Courtyard + Private Meeting Room (8–20 pax)",
    whatsappDisplay: "0878-5684-9947",
    whatsappNumber: "6287856849947",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gould+Coffee+and+Eatery+Prasasta+Building+Jl+Kawi+Raya+No+37+Setiabudi+Jakarta",
    googleReviewUrl:
      "https://www.google.com/maps/search/?api=1&query=Gould+Coffee+and+Eatery+Setiabudi+Jakarta",
    gofoodUrl:
      "https://gofood.co.id/en/search?q=Gould%20Coffee%20Setiabudi",
    grabfoodUrl:
      "https://food.grab.com/id/en/restaurants?search=Gould%20Coffee%20Setiabudi",
    image:
      "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Sunlit plant-filled wooden dining room and courtyard ambiance at Gould Setiabudi",
    facilities: [
      "Private Meeting Room (8–20 Pax)",
      "Lush Plant Courtyard",
      "2-Story Sunlit Dining",
      "Fast Wi-Fi & Power Outlets",
    ],
    hasMeetingRoom: true,
  },
  benhil: {
    id: "benhil",
    name: "Gould Benhil",
    shortName: "Benhil",
    badge: "Bendungan Hilir • One Benhil",
    building: "One Benhil (MBV Building)",
    address:
      "One Benhil (MBV Building), Jl. Bendungan Hilir No. 124, Bendungan Hilir, Tanah Abang, Jakarta Pusat 10210",
    district: "Jakarta Pusat",
    hoursPrimary: "Mon–Tue & Thu–Sun • 08.00 – 22.00 WIB",
    hoursSecondary: "Wednesday • 08.00 – 21.00 WIB",
    hoursShort: "08.00–22.00 (Wed 21.00)",
    vibe: "Modern minimalist earthy interior with expansive indoor seating—ideal for WFC laptop sessions, group hangouts, and office lunch rushes.",
    capacityNote: "Expansive WFC Indoor Hall + Group Lunch Tables",
    whatsappDisplay: "0877-8575-5579",
    whatsappNumber: "6287785755579",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gould+Coffee+and+Eatery+One+Benhil+Jl+Bendungan+Hilir+No+124+Jakarta",
    googleReviewUrl:
      "https://www.google.com/maps/search/?api=1&query=Gould+Coffee+and+Eatery+Bendungan+Hilir+Jakarta",
    gofoodUrl:
      "https://gofood.co.id/en/search?q=Gould%20Coffee%20Benhil",
    grabfoodUrl:
      "https://food.grab.com/id/en/restaurants?search=Gould%20Coffee%20Bendungan%20Hilir",
    image:
      "https://images.unsplash.com/photo-1553487164-47dd19cf0a72?auto=format&fit=crop&w=1200&q=80",
    imageAlt:
      "Minimalist natural oak tables and spacious WFC interior at Gould Bendungan Hilir",
    facilities: [
      "WFC Laptop Friendly",
      "Abundant Power Outlets",
      "Expansive Indoor Seating",
      "Central CBD Lunch Spot",
    ],
    hasMeetingRoom: false,
  },
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "tiger-bomb",
    name: "Tiger Bomb",
    price: "Rp 45.000",
    categories: ["Coffee & Bombs"],
    badge: {
      label: "Iconic Signature",
      tone: "flamingo",
    },
    vibeTags: ["Double Ristretto", "Citrus Cream"],
    description:
      "Double ristretto shaken with homemade velvety orange cream and fresh orange zest.",
    image:
      "https://images.unsplash.com/photo-1773798261911-a8c27cd9ddb4?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Tiger Bomb iced double ristretto topped with velvety citrus cream and fresh orange slice",
  },
  {
    id: "mont-blanc",
    name: "Mont Blanc",
    price: "Rp 48.000",
    categories: ["Coffee & Bombs"],
    badge: {
      label: "Aromatic Favorite",
      tone: "flamingo",
    },
    vibeTags: ["Cold Brew", "Spiced Sweet Cream"],
    description:
      "Light, aromatic cold-brewed coffee layered with sweet cream, warm nutmeg & cinnamon, and bright citrus notes.",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Mont Blanc cold brew coffee topped with silky spiced sweet cream in glass",
  },
  {
    id: "gould-standard-benedict",
    name: "The Gould Standard (House Benedict)",
    price: "Rp 85.000",
    categories: ["All-Day Brunch"],
    badge: {
      label: "Brunch Classic",
      tone: "flamingo",
    },
    vibeTags: ["Poached Eggs", "Artisan Sourdough"],
    description:
      "Poached eggs, house-cured protein, and silky hollandaise served over warm toasted sourdough.",
    image:
      "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "The Gould Standard House Eggs Benedict with golden hollandaise on toasted sourdough",
  },
  {
    id: "dirty-canele-bomb",
    name: "Dirty Bomb & Canelé Bomb",
    price: "Rp 42.000 – Rp 55.000",
    categories: ["Coffee & Bombs", "Pastries & Sweets"],
    badge: {
      label: "Signature Pairing",
      tone: "oak",
    },
    vibeTags: ["Chilled Milk Espresso", "French Pastry"],
    description:
      "Signature cold-milk espresso creations paired with caramelized, custardy French canelé pastries.",
    image:
      "https://images.unsplash.com/photo-1795516806316-ee25f42217bb?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Caramelized French canelé pastries paired with Gould's chilled Dirty Bomb espresso",
  },
  {
    id: "hot-cappuccino-lite",
    name: "Hot Cappuccino Lite",
    price: "Rp 38.000",
    categories: ["Coffee & Bombs"],
    badge: {
      label: "Melbourne Pour",
      tone: "sage",
    },
    vibeTags: ["Velvety Microfoam", "Specialty Roast"],
    description:
      "Smooth Australian-style velvety microfoam poured over our balanced house specialty roast.",
    image:
      "https://images.unsplash.com/photo-1760175445000-0e01e193d1cd?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Australian-style Hot Cappuccino Lite with silky latte art in ceramic cup",
  },
  {
    id: "butchers-steak-sandwich",
    name: "The Butcher's Steak Sandwich",
    price: "Rp 150.000",
    categories: ["All-Day Brunch", "Melbourne Mains"],
    badge: {
      label: "Lunch Favorite",
      tone: "sage",
    },
    vibeTags: ["Prime Beef", "Crusty Ciabatta"],
    description:
      "Seared prime beef slices, slow-caramelized onions, peppery rocket, and house aioli in crusty artisan bread.",
    image:
      "https://images.unsplash.com/photo-1559054663-e8d23213f55c?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "The Butcher's Steak Sandwich layered with seared beef, rocket, and aioli on crusty bread",
  },
  {
    id: "peri-peri-chicken",
    name: "Peri-Peri Chicken",
    price: "Rp 100.000",
    categories: ["Melbourne Mains"],
    badge: {
      label: "Hearty Plate",
      tone: "sage",
    },
    vibeTags: ["Flame-Grilled", "House Peri Sauce"],
    description:
      "Flame-grilled spiced chicken served with roasted golden sides and vibrant house peri-peri sauce.",
    image:
      "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Flame-grilled Peri-Peri Chicken plated with herbs and roasted sides",
  },
  {
    id: "ny-strip-steak-frites",
    name: "NY Strip Steak Frites",
    price: "Rp 250.000",
    categories: ["Melbourne Mains"],
    badge: {
      label: "Chef's Cut",
      tone: "flamingo",
    },
    vibeTags: ["Prime Strip", "Herb Butter & Fries"],
    description:
      "Juicy New York strip steak seared to temperature, served with crispy golden fries and aromatic herb butter.",
    image:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "NY Strip Steak Frites topped with melting herb butter alongside golden fries",
  },
  {
    id: "gould-jam-doughnuts",
    name: "Gould Jam Doughnuts",
    price: "Rp 45.000",
    categories: ["Pastries & Sweets", "All-Day Brunch"],
    badge: {
      label: "Melbourne Sweet",
      tone: "flamingo",
    },
    vibeTags: ["Served Warm", "House Berry Jam"],
    description:
      "Warm sugar-dusted Australian-style doughnuts generously filled with house raspberry & strawberry jam.",
    image:
      "https://images.unsplash.com/photo-1543876604-b8ac0e7ded00?auto=format&fit=crop&w=1000&q=80",
    imageAlt:
      "Warm sugar-dusted Gould Jam Doughnuts filled with house berry jam",
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "review-1",
    guest: "Nadya Kusuma",
    role: "Product Designer & Weekend Brunch Regular",
    branchLabel: "Gould Setiabudi",
    dishMention: "Tiger Bomb & House Benedict",
    quote:
      "The Tiger Bomb genuinely lives up to the hype—bright citrus aroma on the nose, velvety cream, and zero bitterness in the ristretto. Paired with The Gould Standard in the sunlit plant courtyard, it feels straight out of Fitzroy.",
    rating: 5,
  },
  {
    id: "review-2",
    guest: "Raka Pradipta",
    role: "Tech Lead • Remote WFC Team",
    branchLabel: "Gould Benhil",
    dishMention: "Mont Blanc & Steak Sandwich",
    quote:
      "Easily my go-to WFC base in Central Jakarta. Outlets at almost every oak table, reliable Wi-Fi for back-to-back calls, and a serious kitchen—the Butcher's Steak Sandwich beats half the bistros in town.",
    rating: 5,
  },
  {
    id: "review-3",
    guest: "Clarissa Wijaya",
    role: "Brand Partnerships Manager",
    branchLabel: "Setiabudi Meeting Room",
    dishMention: "Private Room (14 Pax) & Jam Doughnuts",
    quote:
      "Booked the Setiabudi private room for a half-day client workshop via WhatsApp in under five minutes. Warm hospitality, calm acoustics, and warm Jam Doughnuts mid-session won the entire room over.",
    rating: 5,
  },
];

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
    `Hi ${branch.name} team! I'd like to reserve a table:`,
    `• Branch: ${branch.name} (${branch.building})`,
    `• Space: ${params.spaceType}`,
    `• Guests: ${params.pax}`,
    `• Date & Time: ${params.date} at ${params.time} WIB`,
  ];
  if (params.guestName?.trim()) {
    lines.push(`• Name: ${params.guestName.trim()}`);
  }
  if (params.notes?.trim()) {
    lines.push(`• Notes: ${params.notes.trim()}`);
  }
  lines.push("Please let me know availability. Thank you!");

  return `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function buildQuickBranchWhatsAppUrl(
  branchId: BranchId,
  customPrompt?: string
): string {
  const branch = BRANCHES[branchId];
  const text =
    customPrompt ??
    `Hi ${branch.name}! I'd like to check table availability / place an order today.`;
  return `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
}

export function buildDishPreOrderWhatsAppUrl(
  branchId: BranchId,
  dishName: string,
  dishPrice: string
): string {
  const branch = BRANCHES[branchId];
  const text = `Hi ${branch.name}! I'd like to pre-order / reserve for dine-in:\n• 1x ${dishName} (${dishPrice})\n\nCould you confirm availability today?`;
  return `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
}
