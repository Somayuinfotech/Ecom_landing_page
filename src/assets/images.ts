import bridalPortrait from "./images/bride-wearing-gold-pearl-jewellery.webp";
import ringOnStone from "./images/diamond-ring-on-dark-stone.webp";
import roseGoldChoker from "./images/rose-gold-diamond-choker-necklace.webp";
import luxuryRingBox from "./images/diamond-engagement-ring-in-velvet-box.webp";
import retailShowroom from "./images/aristocarat-retail-jewellery-showroom.webp";
import wholesaleShowroom from "./images/aristocarat-jewellery-wholesaler-showroom.webp";
import manufacturingWorkshop from "./images/aristocarat-jewellery-manufacturing-workshop.webp";
import demoDesktop from "./images/projects/jewellery-website-demo-storefront-desktop.webp";
import demoMobile from "./images/projects/jewellery-website-demo-storefront-mobile.webp";
import multiDeviceLeft from "./images/multi-device-storefront-left.webp";
import multiDevice from "./images/multi-device-storefront.webp";
import multiDeviceRight from "./images/multi-device-storefront-right.webp";

export const IMAGES = {
  bridalPortrait,
  ringOnStone,
  roseGoldChoker,
  luxuryRingBox,
  retailShowroom,
  wholesaleShowroom,
  manufacturingWorkshop,
  demoDesktop,
  demoMobile,
  multiDeviceLeft,
  multiDevice,
  multiDeviceRight,
};

/** Intrinsic pixel sizes. Update when an image file is replaced. */
const SIZES: Record<string, [number, number]> = {
  [bridalPortrait]: [1173, 1341],
  [ringOnStone]: [1339, 1174],
  [roseGoldChoker]: [1352, 1163],
  [luxuryRingBox]: [1024, 1024],
  [retailShowroom]: [1536, 1024],
  [wholesaleShowroom]: [1536, 1024],
  [manufacturingWorkshop]: [1536, 1024],
  [demoDesktop]: [1200, 4667],
  [multiDeviceLeft]: [768, 1024],
  [multiDevice]: [1536, 1024],
  [multiDeviceRight]: [768, 1024],
  [demoMobile]: [780, 1688],
};

/** width/height attributes for an <img>, so the browser reserves space before it loads (avoids layout shift). */
export const imageSize = (src: string) => {
  const s = SIZES[src];
  return s ? { width: s[0], height: s[1] } : {};
};
