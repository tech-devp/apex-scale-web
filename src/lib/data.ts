export type Project = {
  id: string;
  title: string;
  category: string;
  status: "Concept" | "Demo" | "Client Project";
  summary: string;
  description: string;
  goal: string;
  features: string[];
  tech: string[];
  theme: "restaurant" | "studio" | "business";
  featured: boolean;
  liveUrl: string;
};
export const projects: Project[] = [
  {
    id: "restaurant",
    title: "Local Restaurant Website",
    category: "Restaurant",
    status: "Concept",
    summary: "A warm, inviting digital home for a neighbourhood restaurant.",
    description:
      "An original concept exploring how a restaurant can introduce its food, atmosphere and menu through a clear, welcoming website. This is a design concept, not a client commission.",
    goal: "Help visitors explore the menu and make a reservation enquiry.",
    features: [
      "Mobile-friendly menu",
      "Atmosphere gallery",
      "Reservation enquiry",
      "Opening-hours section",
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    theme: "restaurant",
    featured: true,
    liveUrl: "",
  },
  {
    id: "creative",
    title: "Creative Portfolio",
    category: "Portfolio",
    status: "Concept",
    summary: "An editorial portfolio that puts creative work centre stage.",
    description:
      "A portfolio concept for an independent creative, with thoughtful typography and a flexible project layout. All identity and preview content is fictional and used only to illustrate the design.",
    goal: "Present a creative practice clearly and invite project enquiries.",
    features: [
      "Selected-work gallery",
      "Project case studies",
      "Personal introduction",
      "Contact section",
    ],
    tech: ["HTML5", "CSS3", "JavaScript"],
    theme: "studio",
    featured: true,
    liveUrl: "",
  },
  {
    id: "business",
    title: "Professional Services",
    category: "Business",
    status: "Concept",
    summary: "A confident, clear website for a service-led business.",
    description:
      "A business website concept built around straightforward service information and a clear next step. The illustrated business is fictional; this is not a delivered client project.",
    goal: "Make services easier to understand and encourage qualified enquiries.",
    features: ["Service overview", "Simple enquiry journey", "FAQ section", "Mobile-first layout"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    theme: "business",
    featured: true,
    liveUrl: "",
  },
  {
    id: "launch",
    title: "Startup Landing Page",
    category: "Landing Page",
    status: "Concept",
    summary: "A focused launch page that makes a new idea easy to understand.",
    description:
      "A product-launch concept with a concise value proposition, feature sections and a direct enquiry action. No product performance or customer claims are implied.",
    goal: "Explain a new offering and guide visitors to get in touch.",
    features: ["Benefit-led introduction", "Feature sections", "FAQ accordion", "Enquiry action"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    theme: "business",
    featured: false,
    liveUrl: "",
  },
  {
    id: "learning",
    title: "Coaching Website",
    category: "Education",
    status: "Concept",
    summary: "A welcoming foundation for an independent educator.",
    description:
      "A concept for presenting coaching programmes and learning opportunities. It includes no invented educator credentials or student outcomes.",
    goal: "Help visitors compare learning options and enquire.",
    features: ["Programme overview", "Learning approach", "Course information", "Enquiry section"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    theme: "studio",
    featured: false,
    liveUrl: "",
  },
  {
    id: "local",
    title: "Local Services Website",
    category: "Local Services",
    status: "Concept",
    summary: "A practical online presence for a local service business.",
    description:
      "A local-services concept featuring clear information and contact options. Service areas and business details would be supplied by the actual owner.",
    goal: "Help potential customers understand and request a service.",
    features: ["Services grid", "Process overview", "Service-area section", "Contact options"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    theme: "business",
    featured: false,
    liveUrl: "",
  },
];
export const templateCategories = [
  "Restaurant & Café",
  "Salon & Beauty",
  "Education & Coaching",
  "Portfolio & Creative",
  "Local Services",
  "Retail & Small Shop",
  "Professional Services",
  "Startup / Landing",
];
export type Template = {
  id: string;
  name: string;
  category: string;
  bestFor: string;
  pages: string[];
  features: string[];
  theme: Project["theme"];
  customisable: string[];
};
export const templates: Template[] = templateCategories.map((category, index) => ({
  id: `foundation-${index}`,
  name:
    [
      "The Table",
      "The Beauty Edit",
      "Learn & Grow",
      "The Creative",
      "Neighbourhood",
      "The Small Shop",
      "Clear Practice",
      "Launchpad",
    ][index] ?? "Website Foundation",
  category,
  bestFor: category.toLowerCase(),
  pages: ["Home", "Services / Offerings", "About", "Contact"],
  features:
    index === 0
      ? ["Menu section", "Gallery", "Reservation enquiry", "Contact section"]
      : ["Clear offerings", "Flexible gallery", "Mobile-first layout", "Enquiry section"],
  theme: index === 0 ? "restaurant" : index % 2 === 0 ? "business" : "studio",
  customisable: [
    "Colours & typography",
    "Your logo & imagery",
    "Copy & page sections",
    "Domain & hosting setup",
  ],
}));
/** Publish only genuine, authorised feedback. Optional photos require photoAuthorized: true. */
export type Review = {
  name: string;
  business: string;
  quote: string;
  date: string;
  rating?: number;
  photo?: string;
  photoAuthorized?: boolean;
};
export const reviews: Review[] = [];
export function filterItems<T extends { category: string }>(
  items: T[],
  category: string,
  query: string,
  getText: (item: T) => string,
) {
  return items.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      getText(item).toLowerCase().includes(query.trim().toLowerCase()),
  );
}
