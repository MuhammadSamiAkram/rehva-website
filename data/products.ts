// PLACEHOLDER DATA. Stage 6 moves this into the PostgreSQL database
// and the admin dashboard. Prices are in PKR.
export type Product = {
  slug: string;
  name: string;
  category: "Unstitched" | "Ready to wear";
  price: number;
  salePrice?: number;
  description: string;
  sizes: string[];
  colours: string[];
  images: string[];
  tone: string; // placeholder image colour
  isNew: boolean;
};

const std = ["XS", "S", "M", "L", "XL"];
const productPhotos = (slug: string, count: number) =>
  Array.from({ length: count }, (_, index) => `/images/products/${slug}/${String(index + 1).padStart(2, "0")}.webp`);

export const products: Product[] = [
  {
    slug: "noor-lawn-3pc",
    name: "Noor",
    category: "Unstitched",
    price: 9800,
    description: "A graceful unstitched ensemble in a dreamy ivory-to-mint ombré. Delicate gold hand-embellishments shimmer down the front and along the hem. Crafted in a fluid premium fabric with a beautifully dyed matching dupatta. Soft, fresh, and luminous — like morning light over green hills.",
    sizes: ["Unstitched"],
    colours: ["Ivory to soft mint green ombré"],
    images: productPhotos("noor-lawn-3pc", 11),
    tone: "#C9D3C4",
    isNew: true,
  },
  {
    slug: "mahtab-kurta",
    name: "Mahtab",
    category: "Unstitched",
    price: 6400,
    description: "Radiant fuchsia pink unstitched suit that glows like moonlight at its brightest. Intricate gold detailing and sequins scatter across the fabric, with a delicate scalloped neckline and tassel accents. Paired with flowing palazzo pants and a wide dupatta. Bold, joyful, and impossible to ignore.",
    sizes: ["Unstitched"],
    colours: ["Vibrant fuchsia pink"],
    images: productPhotos("mahtab-kurta", 10),
    tone: "#D94A83",
    isNew: true,
  },
  {
    slug: "zara-chiffon-3pc",
    name: "Zara",
    category: "Unstitched",
    price: 14500,
    salePrice: 11900,
    description: "Rich, velvety crimson red kurta set with delicate gold embroidery tracing the neckline and hem. Sleeveless design lends a modern touch, while the matching red dupatta drapes softly. Timeless, regal, and effortlessly elegant — the colour of passion and celebration.",
    sizes: ["Unstitched"],
    colours: ["Deep crimson red"],
    images: productPhotos("zara-chiffon-3pc", 12),
    tone: "#9F233B",
    isNew: false,
  },
  {
    slug: "sehr-co-ord",
    name: "Falak",
    category: "Ready to wear",
    price: 7900,
    description: "Deep black fabric adorned with a magnificent dupatta featuring large shimmering antique gold paisley motifs — like stars scattered across the night sky. Subtle gold detailing trims the kurta. Majestic, bold, and breathtakingly beautiful — the sky above you.",
    sizes: std,
    colours: ["Black with antique gold paisley"],
    images: productPhotos("sehr-co-ord", 16),
    tone: "#211D1C",
    isNew: true,
  },
  {
    slug: "amal-kameez",
    name: "Aftab",
    category: "Ready to wear",
    price: 5600,
    description: "Pure ivory cream kurta glowing with intricate gold embroidery from hem to neck — like sunlight spilling across fresh snow. Full sleeves and a graceful straight silhouette, paired with a soft ivory dupatta edged in delicate gold. Warm, radiant, and glorious — the morning sun in fabric form.",
    sizes: std,
    colours: ["Ivory cream with gold embroidery"],
    images: productPhotos("amal-kameez", 12),
    tone: "#EEE8DC",
    isNew: false,
  },
  {
    slug: "falak-khaddar-3pc",
    name: "Inaya",
    category: "Ready to wear",
    price: 12800,
    description: "Vibrant fuchsia peplum kurta with puffed sleeves and rich gold detailing across the yoke. Striking magenta trousers paired with a bold contrasting orange dupatta trimmed in gold. Bursting with colour, confidence, and life — blooming grace in full splendour.",
    sizes: std,
    colours: ["Fuchsia pink with bright orange dupatta"],
    images: productPhotos("falak-khaddar-3pc", 13),
    tone: "#E35C88",
    isNew: false,
  },
  {
    slug: "inaya-angrakha",
    name: "Sehr",
    category: "Ready to wear",
    price: 8700,
    description: "Enchanting saree that fades gently from soft peach into dreamy blush pink. Tiny gold sequins trail like stardust along the border and across the sheer pallu. Light as air, soft as a whisper. Mesmerising and magical — pure enchantment woven into fabric.",
    sizes: std,
    colours: ["Blush pink to soft peach ombré"],
    images: productPhotos("inaya-angrakha", 16),
    tone: "#E8C7C4",
    isNew: true,
  },
  {
    slug: "rida-dupatta-set",
    name: "Rida",
    category: "Ready to wear",
    price: 10900,
    description: "Serene sky-blue saree sprinkled with glistening gold and silver sequins that catch the light like sunlight on still water. Drapes fluidly and beautifully. Calm, peaceful, and glamorous — the colour of a clear, beautiful sky.",
    sizes: std,
    colours: ["Soft sky blue with sparkling accents"],
    images: productPhotos("rida-dupatta-set", 14),
    tone: "#AFCFE1",
    isNew: true,
  },
];

export const categories = ["Unstitched", "Ready to wear"] as const;
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
