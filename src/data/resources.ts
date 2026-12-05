import { IMAGES } from "../assets/images";

/**
 * Guides and checklists for /resources.
 * Only publish a guide once it has genuinely useful content — the hub lists everything in this array.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; text: string };

export interface Guide {
  slug: string;
  path: string;
  category: "Guide" | "Checklist";
  title: string;
  seoTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  readMinutes: number;
  published: string;
  updated: string;
  body: Block[];
}

export const GUIDES: Guide[] = [
  {
    slug: "take-your-jewellery-store-online",
    path: "/resources/take-your-jewellery-store-online",
    category: "Checklist",
    title: "Taking your jewellery store online: a 10-step checklist",
    seoTitle: "Take Your Jewellery Store Online: 10-Step Checklist",
    description:
      "A practical checklist for jewellers launching a website — from choosing a domain and photographing stock to pricing, enquiries and launch day.",
    image: IMAGES.retailShowroom,
    imageAlt: "Aristocarat retail jewellery showroom with necklaces in lit display cases",
    readMinutes: 6,
    published: "2026-10-18",
    updated: "2026-10-18",
    body: [
      { type: "p", text: "Most customers now look a jeweller up online before they visit. A good website doesn't replace your showroom — it brings the right people to it, and lets loyal customers browse new collections from home. Use this checklist to plan your launch." },
      { type: "h2", text: "1. Decide what the website is for" },
      { type: "p", text: "Be clear about the main job. Some jewellers want full online orders; many prefer an enquiry-first website where customers shortlist pieces and then call, WhatsApp or visit. You can start enquiry-first and add online ordering later." },
      { type: "h2", text: "2. Secure your domain name" },
      { type: "p", text: "Use your shop name where possible, keep it short and easy to spell, and avoid hyphens. If your exact name is taken, add your city (for example, yournamejewellers or yournamejaipur)." },
      { type: "h2", text: "3. Choose the collections to launch with" },
      { type: "p", text: "You don't need every piece online on day one. Start with best-sellers and the categories customers ask about most — bridal sets, everyday gold, rings, mangalsutras — and add more each week." },
      { type: "h2", text: "4. Photograph your products consistently" },
      { type: "p", text: "Clear, consistent photos matter more than an expensive camera. Use the same background and lighting for each category so your catalogue looks professional. Our photography guide covers this step by step." },
      { type: "h2", text: "5. Write useful product details" },
      { type: "ul", items: ["Metal and purity (for example, 22K / 916)", "Gross weight and net weight", "Stone details: type, count and carat where relevant", "Size or length, and whether it can be adjusted", "Hallmark and certification details"] },
      { type: "h2", text: "6. Set up pricing you can maintain" },
      { type: "p", text: "Decide whether to show prices, a starting price, or 'price on request'. If you show prices, calculate them from weight, purity, making charges and the day's gold rate, so they update without editing every product by hand." },
      { type: "h2", text: "7. Make enquiries effortless" },
      { type: "p", text: "Add a WhatsApp button on every product, show your phone number and showroom address clearly, and make sure every enquiry is saved so nobody falls through the cracks." },
      { type: "h2", text: "8. Add trust signals" },
      { type: "ul", items: ["Your showroom photos and address with a map", "Hallmarking and certification information", "Exchange, buy-back and return policies", "Genuine customer reviews"] },
      { type: "h2", text: "9. Check it on a phone" },
      { type: "p", text: "Most visitors will arrive on a mobile phone. Before launch, browse your whole website on a phone: check that photos load quickly, text is readable and buttons are easy to tap." },
      { type: "h2", text: "10. Launch, then tell your customers" },
      { type: "p", text: "Share the link with existing customers, add it to your Google Business Profile, Instagram bio and visiting cards, and print a QR code for the counter. Then keep adding new pieces regularly — fresh collections give people a reason to come back." },
      { type: "tip", text: "Start small and keep improving. A website with 50 well-photographed, well-described pieces will do more for you than 500 pieces with poor photos." },
    ],
  },
  {
    slug: "photograph-jewellery-for-your-website",
    path: "/resources/photograph-jewellery-for-your-website",
    category: "Guide",
    title: "How to photograph jewellery for your website",
    seoTitle: "How to Photograph Jewellery for Your Website",
    description:
      "Simple, affordable techniques for taking clean, consistent jewellery photos with a phone — lighting, backgrounds, angles and editing.",
    image: IMAGES.luxuryRingBox,
    imageAlt: "Diamond engagement ring in a lavender velvet box",
    readMinutes: 5,
    published: "2026-10-18",
    updated: "2026-10-18",
    body: [
      { type: "p", text: "Customers can't touch a piece online, so your photos have to do the work. The good news: a recent smartphone, soft light and a little consistency are enough for a professional-looking catalogue." },
      { type: "h2", text: "What you need" },
      { type: "ul", items: ["A smartphone with a good camera", "A small tripod or phone stand", "A light tent or two white foam boards", "A plain white or light-grey background", "A soft cloth and gloves to keep pieces fingerprint-free"] },
      { type: "h2", text: "Get the lighting right" },
      { type: "p", text: "Use soft, even light. Daylight from a large window (not direct sun) works well, or two lamps with diffusers on either side of the piece. Hard, direct light creates harsh reflections on gold and makes stones look dull." },
      { type: "p", text: "Use white boards to bounce light back onto the piece and fill shadows. For diamonds and stones, a small point of light can add sparkle — experiment with its position." },
      { type: "h2", text: "Keep backgrounds consistent" },
      { type: "p", text: "Pick one background for your main product photos and stick to it, so your catalogue looks uniform. Plain white or light grey works for most pieces; a soft cream or velvet surface suits lifestyle and bridal shots." },
      { type: "h2", text: "Shoot the right angles" },
      { type: "ol", items: ["Front view showing the full piece", "Close-up of the main design detail or stone", "Side or back view (clasp, setting, hallmark area)", "On a model or bust, to show size and how it sits", "In the hand or next to a common object for scale"] },
      { type: "h2", text: "Focus and stability" },
      { type: "p", text: "Use a tripod and the phone's timer to avoid shake. Tap the screen to focus on the most important detail, and lower the exposure slightly if gold looks washed out. Avoid digital zoom — move the phone closer or crop later instead." },
      { type: "h2", text: "Edit lightly and consistently" },
      { type: "ul", items: ["Crop all photos to the same shape (square works well)", "Correct white balance so gold looks like gold, not orange", "Remove dust spots, but don't change the colour of metal or stones", "Export at a sensible size so pages load quickly on phones"] },
      { type: "tip", text: "Accuracy builds trust. Edit to make photos clean and clear, never to make a piece look different from how it does in your showroom." },
    ],
  },
  {
    slug: "jewellery-product-page-checklist",
    path: "/resources/jewellery-product-page-checklist",
    category: "Checklist",
    title: "What every jewellery product page should show",
    seoTitle: "Jewellery Product Page Checklist: What to Show",
    description:
      "A checklist of the details customers look for on a jewellery product page — purity, weights, hallmark and HUID, price breakup, policies and more.",
    image: IMAGES.roseGoldChoker,
    imageAlt: "Rose-gold diamond choker necklace",
    readMinutes: 5,
    published: "2026-10-18",
    updated: "2026-10-18",
    body: [
      { type: "p", text: "Buying jewellery is a high-value, high-trust decision. When customers can find every detail they need on a product page, they enquire with confidence instead of moving on. Use this checklist for each product." },
      { type: "h2", text: "The essentials" },
      { type: "ul", items: ["A clear product name (for example, '22K Gold Temple Necklace')", "Several sharp photos, including a close-up and a size reference", "Metal and colour (yellow, white or rose gold; silver; platinum)", "Purity, written the way customers know it (22K / 916, 18K / 750)", "Gross weight and net metal weight"] },
      { type: "h2", text: "Stones and diamonds" },
      { type: "ul", items: ["Stone type, number of stones and total carat weight", "For diamonds: colour, clarity and cut grade where available", "Certificate details and the issuing lab, if certified", "Whether stones are natural or lab-grown — stated clearly"] },
      { type: "h2", text: "Hallmarking details" },
      { type: "p", text: "In India, gold jewellery sold by registered jewellers must carry a BIS hallmark. The hallmark has three parts: the BIS logo, the purity grade (such as 22K916) and a six-digit alphanumeric HUID (Hallmark Unique Identification) number. Customers can check a HUID using the BIS CARE app." },
      { type: "p", text: "Stating that a piece is BIS hallmarked — and explaining how customers can verify it — is a simple, powerful trust signal. Always follow the current BIS rules for your business." },
      { type: "h2", text: "Price, explained" },
      { type: "p", text: "If you show prices, show how they are made up. A clear price breakup reduces doubts and back-and-forth questions." },
      { type: "ul", items: ["Metal value (weight × the day's rate)", "Making charges (per gram or a percentage)", "Stone value, where applicable", "GST", "A note that the price follows the current gold rate"] },
      { type: "h2", text: "Size and fit" },
      { type: "ul", items: ["Ring size, chain length or bangle size", "Whether the size can be adjusted, and any charges", "A size guide or how to measure at home"] },
      { type: "h2", text: "Policies and next steps" },
      { type: "ul", items: ["Exchange and buy-back terms", "Return or cancellation policy", "Delivery time, insurance and packaging", "A clear button to enquire on WhatsApp, call, or book a showroom visit"] },
      { type: "tip", text: "Keep this information in a consistent order on every product page. Customers learn where to look, and comparing pieces becomes easy." },
    ],
  },
];

export const findGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
