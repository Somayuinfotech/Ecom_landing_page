/** Hero feature chips. */

export interface FeatureChip {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
}

/** Hero chips: capability names from the homepage "One platform, connected workflows" section. */
export const HERO_FEATURE_CHIPS: FeatureChip[] = [
  { id: "storefront", title: "Storefront", subtitle: "Built for jewellery discovery", iconName: "Store" },
  { id: "bulk", title: "Bulk tools", subtitle: "Upload in batches", iconName: "Layers" },
  { id: "seo", title: "Get discovered", subtitle: "SEO foundations", iconName: "Search" },
  { id: "imagery", title: "Product imagery", subtitle: "Ecommerce-ready", iconName: "Image" },
];
