import type { LucideIcon } from "lucide-react";
import {
  Store,
  LayoutGrid,
  MessageCircle,
  RefreshCw,
  Search,
  BookOpen,
  Layers,
  Inbox,
  EyeOff,
  Workflow,
  Gem,
  Award,
  Database,
  Send,
  ImageIcon,
} from "lucide-react";
import { IMAGES } from "../assets/images";
import { SITE } from "../seo/site";
import { FAQ, FaqItem } from "./faqs";

export interface SolutionSection {
  Icon: LucideIcon;
  title: string;
  text: string;
}

export interface SolutionCta {
  label: string;
  to: string;
  external?: boolean;
}

export interface Solution {
  slug: string;
  path: string;
  /** Short label for menus. */
  label: string;
  menuText: string;
  audience: string;
  /** Value used to preselect "Business type" on /book-a-demo. */
  businessType: string;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  primaryCta: SolutionCta;
  secondaryCta?: SolutionCta;
  /** Pain points / business-specific needs. Empty hides the section. */
  needsTitle: string;
  needs: string[];
  sectionsTitle: string;
  sections: SolutionSection[];
  closingTitle: string;
  closingCta: SolutionCta;
  faqs: FaqItem[];
}

export const SOLUTIONS: Solution[] = [
  {
    slug: "retail-jewellers",
    path: "/solutions/retail-jewellers",
    label: "Retail Jewellers",
    menuText: "Make your showroom discoverable online",
    audience: "Retail jewellers",
    businessType: "Retail",
    image: IMAGES.retailShowroom,
    imageAlt: "Aristocarat retail jewellery showroom with necklaces in lit display cases and a staff member at the counter",
    seoTitle: "Website Platform for Retail Jewellers | Aristocarat",
    seoDescription:
      "Present your jewellery collections online, organise product information and give customers a clearer way to enquire or connect with your showroom.",
    eyebrow: "For retail jewellers",
    h1: "Make Your Showroom Discoverable Beyond Its Physical Location.",
    lead: "Give your brand and collections a digital home where customers can explore designs, learn about your store and take the next step - whether that is an enquiry, an appointment or an in-store visit.",
    primaryCta: { label: "See the Retail Demo", to: SITE.demos.retail, external: true },
    secondaryCta: { label: "Book a Personalised Walkthrough", to: "/book-a-demo?type=retail" },
    needsTitle: "Sound familiar?",
    needs: [
      "Customers need to ask for product details that could be shown online.",
      "A social profile alone may not provide a structured brand and category experience.",
      "New collections need a reliable place to be presented and updated.",
      "The website should create an easy route to call, message, enquire or visit.",
    ],
    sectionsTitle: "Built for the way customers discover jewellery",
    sections: [
      { Icon: Store, title: "Your digital showroom", text: "Showcase your brand, store story, opening details and curated product collections." },
      { Icon: LayoutGrid, title: "Jewellery that is easier to explore", text: "Organise products by category, collection, occasion or relevant attributes." },
      { Icon: MessageCircle, title: "From interest to conversation", text: "Provide clear product enquiry, call, messaging or appointment actions as configured." },
      { Icon: RefreshCw, title: "Keep the catalogue current", text: "Use bulk upload and standardised product data to reduce repetitive catalogue maintenance." },
      { Icon: Search, title: "Be easier to discover", text: "Use SEO-ready page structure and descriptive product information to support organic discovery." },
    ],
    closingTitle: "Your brand deserves a digital showroom that works as hard as you do.",
    closingCta: { label: "Explore a Retail Storefront Example", to: "/showcase" },
    faqs: [FAQ.domain, FAQ.purchase, FAQ.bulkUpload, FAQ.seo],
  },
  {
    slug: "jewellery-wholesalers",
    path: "/solutions/jewellery-wholesalers",
    label: "Jewellery Wholesalers",
    menuText: "Catalogues built for trade buyers",
    audience: "Jewellery wholesalers",
    businessType: "Wholesale",
    image: IMAGES.wholesaleShowroom,
    imageAlt: "Jewellery wholesaler showroom with trays of gold jewellery on display counters and staff reviewing pieces",
    seoTitle: "Website Platform for Jewellery Wholesalers | Aristocarat",
    seoDescription:
      "Showcase wholesale jewellery ranges and help trade buyers explore your catalogue and send relevant business enquiries.",
    eyebrow: "For jewellery wholesalers",
    h1: "Make Your Catalogue Easier for Trade Buyers to Explore.",
    lead: "Present product ranges in a structured digital catalogue that helps retailers and business buyers find relevant designs, understand product details and enquire more efficiently.",
    primaryCta: { label: "Explore the Wholesale Experience", to: SITE.demos.wholesale, external: true },
    needsTitle: "What a wholesale catalogue has to handle",
    needs: [
      "Large product ranges need structured categories and dependable product attributes.",
      "Trade buyers need clear product identification and a reliable way to request details.",
      "Catalogue updates should not require manually editing every listing.",
      "Some ranges may require restricted visibility, trade-specific information or approved buyer access.",
    ],
    sectionsTitle: "A catalogue experience for trade buyers",
    sections: [
      { Icon: BookOpen, title: "A catalogue built for trade discovery", text: "Organise designs, styles and product attributes into an experience that supports buyer exploration." },
      { Icon: Layers, title: "Less repetitive catalogue work", text: "Use batch product import and updates to reduce manual listing work and improve consistency." },
      { Icon: Inbox, title: "Clearer trade enquiries", text: "Let buyers enquire about selected products or ranges through configured contact pathways." },
      { Icon: EyeOff, title: "Control what different users see", text: "Where supported, configure public, private or buyer-specific catalogue access." },
      { Icon: Workflow, title: "Connect your workflow", text: "Explore supported API and messaging integrations for notifying the right team when a trade enquiry arrives." },
    ],
    closingTitle: "Your designs should be easy for the right buyers to discover.",
    closingCta: { label: "Book a Wholesale Platform Demo", to: "/book-a-demo?type=wholesale" },
    faqs: [FAQ.bulkUpload, FAQ.migration, FAQ.whatsapp, FAQ.domain],
  },
  {
    slug: "jewellery-manufacturers",
    path: "/solutions/jewellery-manufacturers",
    label: "Jewellery Manufacturers",
    menuText: "A professional digital portfolio",
    audience: "Jewellery manufacturers",
    businessType: "Manufacturer",
    image: IMAGES.manufacturingWorkshop,
    imageAlt: "Jewellery manufacturing workshop with craftsmen at workbenches and finished pieces on trays",
    seoTitle: "Website Platform for Jewellery Manufacturers | Aristocarat",
    seoDescription:
      "Present jewellery designs and manufacturing capabilities online to support discovery by retailers, wholesalers and trade partners.",
    eyebrow: "For jewellery manufacturers",
    h1: "Turn Your Designs and Capabilities into a Professional Digital Portfolio.",
    lead: "Present your product ranges, design strengths and manufacturing capabilities in a structured experience built to help prospective retailers, distributors and trade partners understand what you offer.",
    primaryCta: { label: "Explore the Manufacturer Experience", to: SITE.demos.manufacturer, external: true },
    needsTitle: "",
    needs: [],
    sectionsTitle: "A portfolio that opens business conversations",
    sections: [
      { Icon: Gem, title: "Show the range", text: "Present product collections, design families and key product attributes consistently." },
      { Icon: Award, title: "Tell the capability story", text: "Create space for manufacturing specialities, processes, quality approach and business credentials that can be substantiated." },
      { Icon: Database, title: "Make product data easier to manage", text: "Use structured catalogue fields, bulk upload and image standards for more consistent presentation." },
      { Icon: Send, title: "Build a route for trade enquiries", text: "Give buyers a clear form or contact path to request details, catalogues or a conversation." },
      { Icon: ImageIcon, title: "Present imagery consistently", text: "Use approved image preparation workflows to standardise catalogue visuals while preserving product accuracy." },
    ],
    closingTitle: "Let your digital portfolio open the conversation with your next business partner.",
    closingCta: { label: "Discuss Your Manufacturer Website", to: "/book-a-demo?type=manufacturer" },
    faqs: [FAQ.jewelleryFocus, FAQ.bulkUpload, FAQ.backgrounds, FAQ.setupTime],
  },
];

export const findSolution = (slug: string) => SOLUTIONS.find((s) => s.slug === slug);
