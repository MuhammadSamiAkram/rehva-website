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
  { slug: "noor-lawn-3pc", name: "Noor", category: "Unstitched", price: 9800, description: "Printed lawn shirt with dyed cotton trouser and voile dupatta. Three pieces.", sizes: ["Unstitched"], colours: ["Sage", "Ivory"], images: productPhotos("noor-lawn-3pc", 11), tone: "#C9D3C4", isNew: true },
  { slug: "mahtab-kurta", name: "Mahtab", category: "Ready to wear", price: 6400, description: "Straight-cut cotton kurta with a quiet embroidered neckline.", sizes: std, colours: ["Ivory", "Ink"], images: productPhotos("mahtab-kurta", 10), tone: "#E8E1D4", isNew: true },
  { slug: "zara-chiffon-3pc", name: "Zara", category: "Unstitched", price: 14500, salePrice: 11900, description: "Embroidered chiffon shirt, raw silk trouser and net dupatta. Three pieces.", sizes: ["Unstitched"], colours: ["Blush", "Deep green"], images: productPhotos("zara-chiffon-3pc", 12), tone: "#E3CFC9", isNew: false },
  { slug: "sehr-co-ord", name: "Sehr", category: "Ready to wear", price: 7900, description: "Linen shirt and straight trouser set. Relaxed fit, easy to dress up.", sizes: std, colours: ["Stone", "Deep green"], images: productPhotos("sehr-co-ord", 16), tone: "#D8D3C8", isNew: true },
  { slug: "amal-kameez", name: "Amal", category: "Ready to wear", price: 5600, description: "Everyday cotton kameez with side slits and a clean hem.", sizes: std, colours: ["Ink", "Sage"], images: productPhotos("amal-kameez", 12), tone: "#B7BFB5", isNew: false },
  { slug: "falak-khaddar-3pc", name: "Falak", category: "Unstitched", price: 12800, description: "Soft khaddar with threadwork on the sleeves and a wool-blend shawl.", sizes: ["Unstitched"], colours: ["Camel", "Ivory"], images: productPhotos("falak-khaddar-3pc", 13), tone: "#D9C7A8", isNew: false },
  { slug: "inaya-angrakha", name: "Inaya", category: "Ready to wear", price: 8700, description: "Wrap-front angrakha in handwoven-look cotton silk, finished with a gold button.", sizes: std, colours: ["Deep green", "Blush"], images: productPhotos("inaya-angrakha", 16), tone: "#9FB0A3", isNew: true },
  { slug: "rida-dupatta-set", name: "Rida", category: "Unstitched", price: 10900, description: "Jacquard shirt with cambric trouser and a printed silk dupatta. Three pieces.", sizes: ["Unstitched"], colours: ["Stone", "Ink"], images: productPhotos("rida-dupatta-set", 14), tone: "#CFCBC3", isNew: true },
];

export const categories = ["Unstitched", "Ready to wear"] as const;
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
