import { IMAGES } from "../assets/images";

/**
 * Client projects shown in the "Our Work" section.
 *
 * To add a project:
 *  1. Put screenshots (WebP, descriptive filenames) in src/assets/images/projects/
 *     - desktop: a full-page capture, ~1200px wide (any height; it scrolls on hover)
 *     - mobile (optional): one phone screen, ~780×1688
 *  2. Import them in src/assets/images.ts (with their pixel sizes) and add an entry below.
 * The first project with `featured: true` (or the first in the list) is shown large.
 */

export interface ClientProject {
  id: string;
  name: string;
  category: string;
  description: string;
  url: string;
  tags: string[];
  desktopShot: string;
  mobileShot?: string;
  featured?: boolean;
}

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    id: "aristocarat-jewelry",
    name: "Aristocarat Jewelry",
    category: "Jewellery e-commerce store",
    description:
      "A complete online jewellery store — collections by category and metal, trending products, coupon deals and custom orders, with wishlist, cart, WhatsApp and an AI chat assistant built in.",
    url: "https://demo.aristocarat.com/",
    tags: ["Online store", "Custom orders", "Coupons", "WhatsApp", "AI chat assistant"],
    desktopShot: IMAGES.demoDesktop,
    mobileShot: IMAGES.demoMobile,
    featured: true,
  },
];
