import { site } from "@/config/site";

export const formatPrice = (n: number) => `${site.currency} ${n.toLocaleString("en-PK")}`;
