// Fills an empty database with the foundation's real content. Safe to re-run: it skips tables that already have rows.
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { readFileSync } from "fs";
import path from "path";
import { DEFAULTS } from "../src/lib/settings";

const db = new PrismaClient();
const site = JSON.parse(readFileSync(path.join(__dirname, "site.json"), "utf8"));
const gallery: { slug: string; cat: string; caption: string }[] = JSON.parse(readFileSync(path.join(__dirname, "gallery.json"), "utf8"));
const im = (s: string) => `/img/${s}.webp`;
const COLOURS = ["coral", "sky", "mint", "sun", "pink", "tang"];

const PROG_IMG: Record<string, string> = { health: "dsc01663", education: "dsc08100", awareness: "dosfubg1", advocacy: "dsc08488", skills: "ds8", sports: "dsc01562" };
const PROG_SUM: Record<string, string> = {
  health: "Check-ups, referrals and heart surgery through partners such as Chain of Hope.",
  education: "Schools that welcome our children, and parents who can teach at home.",
  awareness: "Walks, campaigns and a whole month each October across Uganda.",
  advocacy: "A founding member of the Africa Down Syndrome Network, speaking up for rights.",
  skills: "Crafts, bee keeping and small projects so families can earn a living.",
  sports: "Football, music, art and dance, because every child has the right to play.",
};

const STORIES = [
  { slug: "kirabo-is-home", image: "dsc08450", colour: "sun", category: "Health", title: "Kirabo is home and running",
    summary: "Kirabo Keith was born with a heart condition. After surgery in Barcelona he is back home in Kampala, full of energy.",
    body: "Kirabo Keith was born with a heart condition, like many children with Down syndrome. Surgery of that kind was out of reach for his family.\n\nThrough our health programme and our partners at Chain of Hope, Kirabo travelled to Barcelona for an operation. Today he is back home in Kampala, standing tall, smiling and full of energy.\n\nEvery check-up we fund helps us find the next child who needs the same chance." },
  { slug: "jane-waves-hello", image: "dsc08439", colour: "sky", category: "Health", title: "Jane waves hello",
    summary: "Jane Amorioit had heart surgery sponsored by Chain of Hope. Today she waves at every visitor.",
    body: "Jane Amorioit was also born with a heart condition. Her surgery in Barcelona was sponsored by Chain of Hope, one of our long-standing partners.\n\nShe came home strong, and she greets visitors with a wave and a smile." },
  { slug: "climbing-mount-elgon", image: "children-with-down-syndrome-and-parents-prepare-for-mt-elgon", colour: "mint", category: "Awareness", title: "Climbing Mount Elgon",
    summary: "Children with Down syndrome and their parents set out together for Mount Elgon to show what they can do.",
    body: "In 2018 children with Down syndrome and their parents prepared to climb Mount Elgon in eastern Uganda.\n\nThe climb was about awareness: showing communities along the way that children with Down syndrome belong outdoors, in the world, doing hard and joyful things." },
  { slug: "bags-that-pay-school-fees", image: "ds8", colour: "pink", category: "Families", title: "Bags that pay school fees",
    summary: "Mothers in our skills programme weave bags and sell them, earning money for food and school.",
    body: "Families affected by Down syndrome often struggle to make ends meet, and many mothers cannot take regular jobs.\n\nIn our skills programme women make and sell crafts such as woven bags and beaded jewellery, and families run projects such as bee keeping, so that they can provide their daily bread." },
  { slug: "a-medal-for-every-player", image: "dsc01562", colour: "tang", category: "Sport", title: "A medal for every player",
    summary: "At the inclusive football day boys and girls with Down syndrome played, scored and were cheered by a crowd.",
    body: "We believe every child has the right to take part in sport. At our football days and talent expo children compete, perform and win medals.\n\nFun and laughter are a basic part of every child’s life, so we organise outings, music, art and dance throughout the year." },
  { slug: "free-treatment-week", image: "dsc08182", colour: "coral", category: "Health", title: "A week of free treatment",
    summary: "Around 21 March we promote free treatment days. Champions like this one help spread the word.",
    body: "Around World Down Syndrome Day we promote free treatment for children with Down syndrome, with dates such as 18 to 22 March.\n\nDown syndrome champions carry the message to their neighbours, so that more families bring their children for care." },
];

const CAPTIONS: Record<string, [string, string?]> = {
  dsc01120: ["Children and families at World Down Syndrome Day 2022, theme “We decide”", "awareness"],
  dsc01531: ["Our footballers line up before the inclusive football day", "sport"],
  d7: ["A mother and her daughter at a parents’ support meeting", "families"],
  dsc01639: ["A home visit from the health team", "health"],
  dsc04341: ["“Be different, make a difference”: World Down Syndrome Day in Kampala", "awareness"],
  dsc01544: ["Trophies and medals waiting for the winners", "sport"],
  dsc01067: ["Beaded jewellery made by mothers in the skills programme", "families"],
  dsc01093: ["Mothers in bright kitenge at the awareness day", "awareness"],
  ds9: ["A hive from the family bee keeping project", "families"],
  dsc01498: ["Children dance on stage at the talent expo", "sport"],
  dsc01013: ["Cutting the cake at the World Down Syndrome Day celebration", "awareness"],
  dsc08103: ["Children colour and draw at a learning session", "families"],
  img20210321144336: ["World Down Syndrome Day 2021 with partners and children", "awareness"],
  dsc06225: ["Parents and children with new footballs", "families"],
  dsc08182: ["A Down syndrome champion promotes free treatment week, 18 to 22 March", "health"],
  dsc07439: ["Pupils in uniform show their socks for World Down Syndrome Day", "awareness"],
  dsc05571: ["Outside the head office in Mutungo", "families"],
  dsc01491: ["A full hall cheers at the talent expo", "sport"],
  dsc01663: ["Volunteer doctors examine a boy during a health check", "health"],
  dsc01572: ["Young footballers receive their medals", "sport"],
  dsc00999: ["Families line up in blue awareness T-shirts", "awareness"],
  ds8: ["Woven bags made by mothers in the skills programme", "families"],
  dsc08450: ["Kirabo Keith, home after heart surgery", "health"],
  dsc08439: ["Jane Amorioit after her heart surgery", "health"],
  dosfubg1: ["An awareness walk through town", "awareness"],
  dsc08315: ["A speaker on the red carpet at World Down Syndrome Day", "awareness"],
};
const CAT_MAP: Record<string, string> = { sports: "sport", awareness: "awareness", health: "health", families: "families", partners: "partners" };

async function main() {
  // settings
  const nav = [
    { label: "About us", href: "/about", feature: { image: im("dsc01582"), title: "Beside Uganda’s families since 2005", text: "Our story, our mission and the people behind the work.", href: "/about" },
      children: [
        { label: "Our story", href: "/about", text: "How we started and what drives us" },
        { label: "Mission and vision", href: "/about#mission", text: "What we work towards" },
        { label: "Our journey", href: "/about#journey", text: "Milestones since 2005" },
        { label: "Team", href: "/team", text: "The people behind the work" },
        { label: "Partners", href: "/partners", text: "Who stands with us" },
      ] },
    { label: "What we do", href: "/what-we-do", feature: { image: im("dsc01572"), title: "Six programmes, one community", text: "Health, school, awareness, advocacy, skills and sport.", href: "/what-we-do" },
      children: site.programmes.map((p: { id: string; title: string }) => ({ label: p.title, href: `/what-we-do/${p.id}`, text: PROG_SUM[p.id] })) },
    { label: "Stories", href: "/stories" },
    { label: "News and events", href: "/events", children: [
        { label: "Events", href: "/events", text: "Dates for the calendar" },
        { label: "News", href: "/news", text: "Updates from the foundation" },
      ] },
    { label: "Gallery", href: "/gallery" },
    { label: "Get involved", href: "/get-involved", children: [
        { label: "Donate", href: "/donate", text: "Fund care, school and skills" },
        { label: "Volunteer", href: "/get-involved#volunteer", text: "Give your time and skills" },
        { label: "Partner with us", href: "/get-involved#partner", text: "Work with us as an organisation" },
        { label: "Contact", href: "/contact", text: "Call, WhatsApp or write" },
      ] },
  ];
  const footer = { ...DEFAULTS.footer, columns: [
    { title: "About us", links: [{ label: "Our story", href: "/about" }, { label: "Mission and vision", href: "/about#mission" }, { label: "Team", href: "/team" }, { label: "Partners", href: "/partners" }] },
    { title: "Our work", links: [{ label: "Programmes", href: "/what-we-do" }, { label: "Stories", href: "/stories" }, { label: "Events", href: "/events" }, { label: "News", href: "/news" }, { label: "Gallery", href: "/gallery" }] },
    { title: "Get involved", links: [{ label: "Donate", href: "/donate" }, { label: "Volunteer", href: "/get-involved#volunteer" }, { label: "Partner with us", href: "/get-involved#partner" }, { label: "Contact", href: "/contact" }] },
  ] };
  for (const [key, value] of Object.entries({ nav, footer })) {
    await db.setting.upsert({ where: { key }, create: { key, value }, update: {} });
  }

  if (!(await db.heroSlide.count())) await db.heroSlide.createMany({ data: [
    { image: im("dsc01120"), colour: "sky", tag: "World Down Syndrome Day", title: "Every child counts in Kampala", text: "Families, children and partners gathered for World Down Syndrome Day under the theme “We decide”.", ctaLabel: "Join us on 21 March", ctaHref: "/events/world-down-syndrome-day" },
    { image: im("dsc01572"), colour: "sun", tag: "Inclusive sport", title: "Medals, goals and a day on the pitch", text: "At our football days every child plays, and every child goes home with a medal.", ctaLabel: "Sport and fun", ctaHref: "/what-we-do/sports" },
    { image: im("dsc01663"), colour: "coral", tag: "Health care", title: "Doctors who know our children", text: "Volunteer doctors check hearts, eyes and growth, and refer children who need surgery.", ctaLabel: "Our health work", ctaHref: "/what-we-do/health" },
    { image: im("dsc00999"), colour: "mint", tag: "Awareness", title: "Out on the road every October", text: "In blue T-shirts, families walk through towns to end the myths that keep children hidden.", ctaLabel: "Read our story", ctaHref: "/about" },
    { image: im("dsc01498"), colour: "pink", tag: "Talent expo", title: "A stage, a crowd and a dance", text: "Our talent expo gives children a stage of their own, in front of a full hall.", ctaLabel: "View the gallery", ctaHref: "/gallery" },
  ].map((s, order) => ({ ...s, order })) });

  if (!(await db.programme.count())) await db.programme.createMany({ data: site.programmes.map((p: { id: string; title: string; body: string[] }, i: number) => ({
    slug: p.id, title: p.title, summary: PROG_SUM[p.id], body: p.body.join("\n\n"), image: im(PROG_IMG[p.id]), colour: COLOURS[i % 6], order: i })) });

  if (!(await db.story.count())) await db.story.createMany({ data: STORIES.map((s, order) => ({ ...s, image: im(s.image), order })) });

  if (!(await db.event.count())) await db.event.createMany({ data: [
    { slug: "world-down-syndrome-day", title: "World Down Syndrome Day", dateLabel: "21 March, every year", dayLabel: "21", colour: "sun", image: im("dsc08315"), featured: true, order: 0,
      summary: "Our biggest day: a celebration in Kampala with families, partners and friends, every year for more than 20 years.",
      body: site.events[0].body + "\n\nThree copies of chromosome 21: that is Down syndrome, and that is why the day is 21 March." },
    { slug: "awareness-month", title: "Down Syndrome Awareness Month", dateLabel: "October", dayLabel: "Oct", colour: "sky", image: im("dsc00999"), order: 1,
      summary: "We take the message on the road to different parts of Uganda.", body: site.events[1].body },
    { slug: "fun-month", title: "Fun month for children", dateLabel: "November", dayLabel: "Nov", colour: "pink", image: im("dsc01491"), order: 2,
      summary: "Sport, music, art, dance, outings and a full hall at the talent expo.", body: site.events[2].body },
  ] });

  if (!(await db.post.count())) await db.post.createMany({ data: [
    { slug: "welcome-to-our-new-website", title: "Welcome to our new website", image: im("dsc01120"), summary: "Find our programmes, stories, events and photos in one place, and reach us more easily.",
      body: "We have rebuilt our website so families, partners and friends can find what they need quickly.\n\nYou can read about our six programmes, follow stories from our families, see dates for the calendar and browse photos from more than a decade of work. Messages sent through the site now reach the team directly." },
  ] });

  if (!(await db.photo.count())) {
    const seen = new Set<string>();
    const rows = gallery.filter((g) => !seen.has(g.slug) && seen.add(g.slug)).map((g, i) => {
      const c = CAPTIONS[g.slug];
      return { image: im(g.slug), caption: c?.[0] || g.caption || "", category: c?.[1] || CAT_MAP[g.cat] || "families", featured: Boolean(c), order: c ? Object.keys(CAPTIONS).indexOf(g.slug) : 100 + i };
    });
    await db.photo.createMany({ data: rows });
  }

  if (!(await db.teamMember.count())) await db.teamMember.createMany({ data: site.team.map((t: { name: string; role: string; photo: string }, i: number) => ({
    slug: t.photo, name: t.name, role: t.role, image: im(t.photo), colour: COLOURS[(i + 3) % 6], leader: i < 5 && t.photo !== "rosina", order: i })) });

  if (!(await db.partner.count())) await db.partner.createMany({ data: site.partners.map((p: { name: string; logo: string }, order: number) => ({ name: p.name, logo: `/img/partners/${p.logo}.png`, order })) });

  if (!(await db.milestone.count())) await db.milestone.createMany({ data: [
    { year: "2005", colour: "sun", image: im("d7"), title: "Where it begins", text: "Down Syndrome Foundation Uganda starts its work with families of children with Down syndrome in Kampala." },
    { year: "2009", colour: "sky", image: im("ds5"), title: "Friends from abroad", text: "Peggy Devine, president of Uganda Spirit USA, meets the founder members and a lasting partnership begins." },
    { year: "2014", colour: "mint", image: im("dsc04335"), title: "A voice for Africa", text: "We join other country representatives in Johannesburg as a founder member of the Africa Down Syndrome Network." },
    { year: "2018", colour: "coral", image: im("children-with-down-syndrome-and-parents-prepare-for-mt-elgon"), title: "Up Mount Elgon", text: "Children and parents prepare to climb Mount Elgon to raise awareness." },
    { year: "Today", colour: "pink", image: im("ds2"), title: "Groups in Kampala and Gulu", text: "Support groups, health referrals, inclusive sport and income projects for families." },
  ].map((m, order) => ({ ...m, order })) });

  if (!(await db.stat.count())) await db.stat.createMany({ data: [
    { value: "2005", label: "The year our work with families began", colour: "sun" },
    { value: "20", suffix: "+", label: "Years of World Down Syndrome Day in Kampala", colour: "sky" },
    { value: "6", label: "Programmes for children and families", colour: "mint" },
    { value: "13", label: "Partners in Uganda and worldwide", colour: "pink" },
  ].map((s, order) => ({ ...s, order })) });

  if (!(await db.page.count())) await db.page.createMany({ data: [
    { slug: "privacy", title: "Privacy", summary: "How we look after the information you send us.",
      body: "When you send a message, sign up for news or offer to volunteer, we keep your name and contact details so we can reply.\n\nWe never sell or share your details. Ask us at any time to see or delete what we hold about you." },
  ] });

  if (!(await db.user.count())) {
    const email = process.env.ADMIN_EMAIL || "admin@downsyndromeuganda.org";
    const password = process.env.ADMIN_PASSWORD;
    if (!password) throw new Error("Set ADMIN_PASSWORD to create the first admin account");
    await db.user.create({ data: { email, name: "Site admin", role: "admin", passwordHash: await bcrypt.hash(password, 12) } });
    console.log("Created admin", email);
  }
  console.log("Seed done");
}

main().finally(() => db.$disconnect());
