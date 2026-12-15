import { db } from "./db";

export type NavLink = { label: string; href: string; text?: string };
export type NavItem = { label: string; href: string; children?: NavLink[]; feature?: { image: string; title: string; text: string; href: string } };

export const DEFAULTS = {
  site: {
    name: "Down Syndrome Foundation Uganda",
    short: "DoSFU",
    tagline: "With families of children with Down syndrome since 2005.",
    phone: "+256 779 761 090",
    whatsapp: "256779761090",
    email: "info@downsyndromeuganda.org",
    address: "Upper Mbuya, Mutungo, Nakawa Division, Kampala",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Upper+Mbuya+Mutungo+Kampala",
    youtube: "1MTkZPys7mU",
    logo: "/img/logo-sm.png",
    mission: "A well organised and supported Down syndrome community with access to skills training, health care, education and counselling.",
    vision: "A healthy, literate and economically secure Down syndrome community in Uganda, treated with equity and fully part of Ugandan society.",
    values: ["Every child belongs", "Families first", "Equity in health and school", "Joy and play"],
    facebook: "", instagram: "", x: "", linkedin: "",
  },
  announcement: { enabled: true, text: "World Down Syndrome Day is every 21 March.", linkLabel: "Celebrate with us in Kampala", linkHref: "/events" },
  nav: [] as NavItem[],
  footer: {
    columns: [] as { title: string; links: NavLink[] }[],
    newsletterTitle: "Get our news by email",
    copyright: "Down Syndrome Foundation Uganda",
  },
  home: {
    aboutTitle: "Beside Uganda’s families since 2005",
    aboutText: "Too many children with Down syndrome in Uganda grow up hidden, without the care or schooling they need. Since 2005 Down Syndrome Foundation Uganda has worked with their families for health care, school, sport, skills and a community that understands.",
    programmesTitle: "What we do",
    programmesText: "Six programmes, run by parents, health workers and volunteers who know these children by name.",
    journeyTitle: "Our journey since 2005",
    journeyText: "Two decades of small steps that added up, from Kampala to a voice across Africa.",
    storiesTitle: "Stories from our families",
    storiesText: "Real children, real parents, real change. These are the moments that keep us going.",
    eventsTitle: "Events and dates",
    eventsText: "Three moments each year bring the whole community out. Come with your family.",
    galleryTitle: "Life at the foundation",
    galleryText: "Photos from awareness days, football pitches, clinics and homes.",
    teamTitle: "The people behind the work",
    teamText: "Parents, nurses and volunteers, led by people who have given years to this cause.",
    partnersTitle: "Partners who stand with us",
    partnersText: "Hospitals, networks and foundations in Uganda and around the world.",
    involvedTitle: "Give a child a doctor, a desk or a football",
    involvedText: "Money, food, clothes and your time all help. Pick the way that suits you.",
    involvedImage: "/img/dsc00978.webp",
  },
  about: {
    messagesTitle: "Words from our leaders",
    directorName: "Michael Okiro Emadit",
    directorRole: "Country Director",
    directorPhoto: "/img/michael.webp",
    directorMessage: "",
    patronName: "Dr. Thelma Awori",
    patronRole: "Patron",
    patronPhoto: "/img/thelma.webp",
    patronMessage: "",
    partnerTitle: "Partner with us",
    partnerText: "Hospitals, schools, companies, churches and foundations: work with us to bring health care, school, skills and play to more families across Uganda.",
    partnerWays: ["Fund a child’s heart surgery or health check", "Sponsor a school place or learning materials", "Support a family skills project", "Bring your team to volunteer at an event"],
  },
  donate: {
    title: "Give a child a full life",
    text: "Every gift goes to health care, school and family support.",
    currency: "UGX",
    amounts: [20000, 50000, 100000],
    instructions: "To give now, send Mobile Money or a bank transfer using the details below, then tell us your name so we can thank you.",
    mobileMoney: "",
    bank: "",
  },
  smtp: { host: "", port: 587, secure: false, user: "", passwordEnc: "", fromName: "Down Syndrome Foundation Uganda", fromEmail: "", notifyTo: "", imapHost: "", imapPort: 993 },
};

export type Settings = typeof DEFAULTS;
export type SettingKey = keyof Settings;

export async function getSetting<K extends SettingKey>(key: K): Promise<Settings[K]> {
  const row = await db.setting.findUnique({ where: { key } });
  const def = DEFAULTS[key];
  if (!row) return def;
  if (Array.isArray(def)) return row.value as Settings[K];
  return { ...(def as object), ...(row.value as object) } as Settings[K];
}

export async function setSetting<K extends SettingKey>(key: K, value: Settings[K]) {
  await db.setting.upsert({ where: { key }, create: { key, value: value as object }, update: { value: value as object } });
}
