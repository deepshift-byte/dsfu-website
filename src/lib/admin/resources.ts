// Describes every editable content type once. The admin list, form and save action are all built from this.
export type FieldType = "text" | "textarea" | "markdown" | "image" | "colour" | "bool" | "number" | "select" | "date" | "slug" | "url" | "gallery";
export type Field = { name: string; label: string; type: FieldType; required?: boolean; options?: [string, string][]; help?: string; from?: string };
export type Resource = {
  key: string; model: string; label: string; singular: string; intro: string;
  fields: Field[]; columns: string[]; title: string; image?: string;
  orderBy: Record<string, "asc" | "desc">[]; sortable?: boolean; publicPath?: (x: Record<string, unknown>) => string | null;
};

export const COLOUR_OPTIONS: [string, string][] = [["sun", "Sunshine yellow"], ["coral", "Coral"], ["sky", "Sky blue"], ["mint", "Mint green"], ["pink", "Pink"], ["tang", "Tangerine"]];
const colour: Field = { name: "colour", label: "Accent colour", type: "colour", options: COLOUR_OPTIONS };
const published: Field = { name: "published", label: "Show on the website", type: "bool" };
const order: Field = { name: "order", label: "Position", type: "number", help: "Lower numbers come first." };
const PHOTO_CATS: [string, string][] = [["awareness", "Awareness days"], ["sport", "Sport and talent"], ["health", "Health"], ["families", "Families"], ["partners", "Partners"]];

export const RESOURCES: Resource[] = [
  { key: "slides", model: "heroSlide", label: "Homepage slides", singular: "slide", intro: "The big photo slides at the top of the home page.", title: "title", image: "image",
    columns: ["tag", "published"], orderBy: [{ order: "asc" }], sortable: true, publicPath: () => "/",
    fields: [
      { name: "title", label: "Headline", type: "text", required: true },
      { name: "tag", label: "Small label above the headline", type: "text", required: true },
      { name: "text", label: "Sentence under the headline", type: "textarea", required: true },
      { name: "image", label: "Photo", type: "image", required: true },
      { name: "ctaLabel", label: "Button text", type: "text", required: true },
      { name: "ctaHref", label: "Button link", type: "url", required: true, help: "A page on this site like /events, or a full web address." },
      colour, published, order] },
  { key: "programmes", model: "programme", label: "Programmes", singular: "programme", intro: "The six areas of work shown under What we do. Each has its own page.", title: "title", image: "image",
    columns: ["slug", "published"], orderBy: [{ order: "asc" }], sortable: true, publicPath: x => `/what-we-do/${x.slug}`,
    fields: [
      { name: "title", label: "Name", type: "text", required: true },
      { name: "slug", label: "Web address", type: "slug", from: "title" },
      { name: "summary", label: "Short summary for cards", type: "textarea", required: true },
      { name: "body", label: "Full page text", type: "markdown" },
      { name: "image", label: "Photo", type: "image", required: true },
      { name: "gallery", label: "More photos for this programme", type: "gallery", help: "Shown as a photo grid on the page. Visitors can tap to enlarge." },
      colour, published, order] },
  { key: "stories", model: "story", label: "Stories", singular: "story", intro: "Family stories. Each card opens its own page.", title: "title", image: "image",
    columns: ["category", "published"], orderBy: [{ order: "asc" }], sortable: true, publicPath: x => `/stories/${x.slug}`,
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Web address", type: "slug", from: "title" },
      { name: "category", label: "Label", type: "text", required: true, help: "For example Health, Sport or Families." },
      { name: "summary", label: "Short summary for cards", type: "textarea", required: true },
      { name: "body", label: "Full story", type: "markdown" },
      { name: "image", label: "Photo", type: "image", required: true },
      { name: "gallery", label: "Photos from this story", type: "gallery", help: "Shown as a photo grid on the page. Visitors can tap to enlarge." },
      colour, published, order] },
  { key: "events", model: "event", label: "Events", singular: "event", intro: "Dates for the calendar. The featured event is shown large on the home page.", title: "title", image: "image",
    columns: ["dateLabel", "featured", "published"], orderBy: [{ featured: "desc" }, { order: "asc" }], sortable: true, publicPath: x => `/events/${x.slug}`,
    fields: [
      { name: "title", label: "Name", type: "text", required: true },
      { name: "slug", label: "Web address", type: "slug", from: "title" },
      { name: "dateLabel", label: "Date as people should read it", type: "text", required: true, help: "For example 21 March 2027, or October." },
      { name: "dayLabel", label: "Big text on the date badge", type: "text", help: "For example 21, or Oct." },
      { name: "startsAt", label: "Exact date (optional)", type: "date" },
      { name: "location", label: "Place", type: "text", required: true },
      { name: "summary", label: "Short summary for cards", type: "textarea", required: true },
      { name: "body", label: "Full details", type: "markdown" },
      { name: "image", label: "Photo", type: "image", required: true },
      { name: "gallery", label: "Photos from this event", type: "gallery", help: "Shown as a photo grid on the page. Visitors can tap to enlarge." },
      { name: "featured", label: "Feature on the home page", type: "bool" },
      colour, published, order] },
  { key: "news", model: "post", label: "News", singular: "news post", intro: "Updates and announcements. Newest first.", title: "title", image: "image",
    columns: ["publishedAt", "published"], orderBy: [{ publishedAt: "desc" }], publicPath: x => `/news/${x.slug}`,
    fields: [
      { name: "title", label: "Headline", type: "text", required: true },
      { name: "slug", label: "Web address", type: "slug", from: "title" },
      { name: "summary", label: "Short summary", type: "textarea", required: true },
      { name: "body", label: "Full text", type: "markdown" },
      { name: "image", label: "Photo", type: "image" },
      { name: "gallery", label: "More photos", type: "gallery", help: "Shown as a photo grid on the page. Visitors can tap to enlarge." },
      { name: "publishedAt", label: "Date", type: "date" },
      published] },
  { key: "photos", model: "photo", label: "Gallery photos", singular: "photo", intro: "Every photo in the gallery. Featured photos also appear in the home page carousel.", title: "caption", image: "image",
    columns: ["category", "featured"], orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }], sortable: true, publicPath: () => "/gallery",
    fields: [
      { name: "image", label: "Photo", type: "image", required: true },
      { name: "caption", label: "Caption", type: "textarea", help: "Say what is happening and who is in it." },
      { name: "category", label: "Category", type: "select", options: PHOTO_CATS },
      { name: "featured", label: "Show in the home page carousel", type: "bool" },
      order] },
  { key: "team", model: "teamMember", label: "Team", singular: "team member", intro: "Leaders appear on the home page. Everyone appears on the Team page.", title: "name", image: "image",
    columns: ["role", "leader", "published"], orderBy: [{ leader: "desc" }, { order: "asc" }], sortable: true, publicPath: x => `/team/${x.slug}`,
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "slug", label: "Web address", type: "slug", from: "name" },
      { name: "role", label: "Role", type: "text", required: true },
      { name: "bio", label: "About this person", type: "markdown" },
      { name: "image", label: "Photo", type: "image" },
      { name: "leader", label: "Part of the leadership", type: "bool" },
      colour, published, order] },
  { key: "partners", model: "partner", label: "Partners", singular: "partner", intro: "Logos in the moving partner strip and on the Partners page.", title: "name", image: "logo",
    columns: ["url"], orderBy: [{ order: "asc" }], sortable: true, publicPath: () => "/partners",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "logo", label: "Logo", type: "image", required: true },
      { name: "url", label: "Website (optional)", type: "url" },
      order] },
  { key: "milestones", model: "milestone", label: "Our journey", singular: "milestone", intro: "The timeline on the home and About pages.", title: "title", image: "image",
    columns: ["year"], orderBy: [{ order: "asc" }], sortable: true, publicPath: () => "/about#journey",
    fields: [
      { name: "year", label: "Year", type: "text", required: true },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "text", label: "Text", type: "textarea", required: true },
      { name: "image", label: "Photo", type: "image", required: true },
      colour, order] },
  { key: "stats", model: "stat", label: "Numbers", singular: "number", intro: "The coloured number cards on the home page. Only use figures you can stand behind.", title: "label",
    columns: ["value"], orderBy: [{ order: "asc" }], sortable: true, publicPath: () => "/",
    fields: [
      { name: "value", label: "Number", type: "text", required: true },
      { name: "suffix", label: "After the number (optional)", type: "text", help: "For example + or %." },
      { name: "label", label: "What it means", type: "text", required: true },
      colour, order] },
  { key: "pages", model: "page", label: "Pages", singular: "page", intro: "Extra pages such as Privacy. The page called about is the long story on the About us page.", title: "title", image: "image",
    columns: ["slug", "published"], orderBy: [{ title: "asc" }], publicPath: x => (x.slug === "about" ? "/about" : `/${x.slug}`),
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "Web address", type: "slug", from: "title" },
      { name: "summary", label: "Introduction", type: "textarea" },
      { name: "body", label: "Page text", type: "markdown" },
      { name: "image", label: "Top photo (optional)", type: "image" },
      { name: "gallery", label: "More photos", type: "gallery", help: "Shown as a photo grid on the page. Visitors can tap to enlarge." },
      published] },
];

export const getResource = (key: string) => RESOURCES.find(r => r.key === key);
export const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);
