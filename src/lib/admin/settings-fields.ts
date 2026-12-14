// Labels and input types for the simple settings sections. Keys match DEFAULTS in lib/settings.ts.
export type SField = { key: string; label: string; type?: "text" | "textarea" | "lines" | "bool" | "number" | "image" | "email" | "url"; help?: string };
export const SETTINGS_SECTIONS: Record<string, { title: string; intro: string; fields: SField[] }> = {
  site: { title: "Site details", intro: "Name, contact details, mission and vision. Used in the header, footer, About page and contact page.", fields: [
    { key: "name", label: "Organisation name" }, { key: "tagline", label: "Short line under the name in the footer" },
    { key: "phone", label: "Phone number" }, { key: "whatsapp", label: "WhatsApp number", help: "Digits only with country code, for example 256779761090." },
    { key: "email", label: "Public email address", type: "email" }, { key: "address", label: "Address" },
    { key: "mapUrl", label: "Map link", type: "url", help: "A Google Maps link to your office." },
    { key: "mission", label: "Mission", type: "textarea" }, { key: "vision", label: "Vision", type: "textarea" },
    { key: "values", label: "Values", type: "lines", help: "One per line. Shown as coloured labels." },
    { key: "youtube", label: "YouTube video ID", help: "The part after watch?v= in the video link. Leave empty to hide the video." },
    { key: "facebook", label: "Facebook page link", type: "url" }, { key: "instagram", label: "Instagram link", type: "url" },
    { key: "x", label: "X (Twitter) link", type: "url" }, { key: "linkedin", label: "LinkedIn link", type: "url" },
    { key: "logo", label: "Logo", type: "image" },
  ] },
  announcement: { title: "Announcement bar", intro: "The dark strip at the very top of every page.", fields: [
    { key: "enabled", label: "Show the announcement bar", type: "bool" }, { key: "text", label: "Message" },
    { key: "linkLabel", label: "Link text" }, { key: "linkHref", label: "Link goes to", type: "url" },
  ] },
  home: { title: "Homepage text", intro: "Headings and introductions for each section of the home page. Slides, programmes, stories and photos are edited under Website content.", fields: [
    { key: "aboutTitle", label: "About section heading" }, { key: "aboutText", label: "About section text", type: "textarea" },
    { key: "programmesTitle", label: "Programmes heading" }, { key: "programmesText", label: "Programmes introduction", type: "textarea" },
    { key: "journeyTitle", label: "Journey heading" }, { key: "journeyText", label: "Journey introduction", type: "textarea" },
    { key: "storiesTitle", label: "Stories heading" }, { key: "storiesText", label: "Stories introduction", type: "textarea" },
    { key: "eventsTitle", label: "Events heading" }, { key: "eventsText", label: "Events introduction", type: "textarea" },
    { key: "galleryTitle", label: "Gallery heading" }, { key: "galleryText", label: "Gallery introduction", type: "textarea" },
    { key: "teamTitle", label: "Team heading" }, { key: "teamText", label: "Team introduction", type: "textarea" },
    { key: "partnersTitle", label: "Partners heading" }, { key: "partnersText", label: "Partners introduction", type: "textarea" },
    { key: "involvedTitle", label: "Get involved heading" }, { key: "involvedText", label: "Get involved introduction", type: "textarea" },
    { key: "involvedImage", label: "Get involved photo", type: "image" },
  ] },
  donate: { title: "Donations", intro: "The donate box on the home page and the Donate page.", fields: [
    { key: "title", label: "Heading" }, { key: "text", label: "Short text", type: "textarea" },
    { key: "currency", label: "Currency" }, { key: "amounts", label: "Suggested amounts", type: "lines", help: "One amount per line, numbers only." },
    { key: "instructions", label: "How to give", type: "textarea" },
    { key: "mobileMoney", label: "Mobile Money details", type: "textarea", help: "Shown on the Donate page. Leave empty to hide." },
    { key: "bank", label: "Bank transfer details", type: "textarea", help: "Shown on the Donate page. Leave empty to hide." },
  ] },
};
