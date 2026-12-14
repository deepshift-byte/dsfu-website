// Fills the photo sets and the longer text on each detail page.
// Only uses facts from the old website and what the photos show. Safe to run again.
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
const I = (...n: string[]) => n.map(x => `/img/${x}.webp`);

const programmes: Record<string, string[]> = {
  health: I("dsc01663", "dsc01639", "dsc08182", "ds12", "ds11", "dsc01610", "dsc01650"),
  education: I("dsc08103", "dsc08100", "d7", "dsc07439", "dsc05571", "dsc01582"),
  awareness: I("dosfubg1", "dsc01120", "dsc04341", "dsc00999", "dsc01093", "children-with-down-syndrome-and-parents-prepare-for-mt-elgon", "img20210321153832"),
  advocacy: I("dsc04335", "ds5", "img20220525153959", "dsc08315", "img20210321144336", "celebrations-to-mark-21st-march-world-down-syndroe-day-2018"),
  skills: I("ds8", "ds7", "dsc01067", "ds6", "ds9", "ds10", "ds3"),
  sports: I("dsc01531", "dsc01572", "dsc01544", "dsc01498", "dsc01491", "dsc06225", "dsc01562", "dsc01560"),
};
const stories: Record<string, string[]> = {
  "kirabo-is-home": I("dsc01639", "dsc01663", "dsc08182"),
  "jane-waves-hello": I("dsc01610", "dsc01619", "dsc01650"),
  "free-treatment-week": I("dsc01663", "dsc01650", "dsc01639", "dsc01610"),
  "climbing-mount-elgon": I("dosfubg1", "dsc00999", "ds4"),
  "bags-that-pay-school-fees": I("ds7", "dsc01067", "ds6", "ds9"),
  "a-medal-for-every-player": I("dsc01572", "dsc01531", "dsc01544", "dsc01560", "dsc01540"),
};
const events: Record<string, { gallery: string[]; body: string }> = {
  "world-down-syndrome-day": {
    gallery: I("dsc01120", "dsc04341", "dsc01013", "img20210321144336", "dsc07439", "celebrations-to-mark-21st-march-world-down-syndroe-day-2018", "dsc08315", "dsc01093"),
    body: `For more than 20 years we have celebrated World Down Syndrome Day here in Kampala. Families, children, partners and friends come together to celebrate and raise awareness.

Three copies of chromosome 21: that is Down syndrome, and that is why the day is 21 March.

## What happens on the day

- Families arrive in matching awareness T-shirts, and many mothers in bright kitenge.
- Speeches from parents, partners and guests, with a theme for the year, such as “We decide” in 2022.
- Schools join in. Pupils show off odd and colourful socks, the world-wide sign of the day.
- Music, dancing and a celebration cake to finish.

## How you can take part

Bring your family, wear your brightest socks, or offer to volunteer on the day. Call or WhatsApp us to find out this year’s place and time.`,
  },
  "awareness-month": {
    gallery: I("dosfubg1", "dsc00999", "dsc01093", "img20210321153832", "children-with-down-syndrome-and-parents-prepare-for-mt-elgon", "ds4"),
    body: `The whole month of October is given to spreading the message about Down syndrome. We travel to different parts of the country to bring Down syndrome to light.

## What happens during the month

- Awareness walks through towns, with families, children and supporters.
- Campaigns that explain what Down syndrome is, and that children with Down syndrome belong in school, in sport and in community life.
- Visits to families and support groups outside Kampala.

## Bring the month to your community

If your school, church or group would like to host us during October, get in touch and we will plan it together.`,
  },
  "fun-month": {
    gallery: I("dsc01491", "dsc01498", "dsc01531", "dsc01572", "dsc01544", "dsc06225", "dsc01566"),
    body: `November is fun month: a month of sports, music, art and dance for the children, with outings and plenty of laughter.

Fun and laughter are a basic part of every child’s life. Every child has the right to play, to perform and to win.

## What happens during the month

- An inclusive football day, with a medal for every player.
- The talent expo, where children dance and perform on stage in front of a full hall.
- Art, music and outings for children and their families.

## Help make it happen

Footballs, transport, prizes and volunteers all make fun month possible. Donate, or tell us how you would like to help.`,
  },
};

async function main() {
  for (const [slug, gallery] of Object.entries(programmes)) await db.programme.updateMany({ where: { slug }, data: { gallery } });
  for (const [slug, gallery] of Object.entries(stories)) await db.story.updateMany({ where: { slug }, data: { gallery } });
  for (const [slug, e] of Object.entries(events)) await db.event.updateMany({ where: { slug }, data: e });
  await db.post.updateMany({ where: { slug: "welcome-to-our-new-website" }, data: { gallery: I("dsc01120", "dsc01572", "ds8", "dsc01663") } });
  // check every photo exists in the library
  const all = [...Object.values(programmes), ...Object.values(stories), ...Object.values(events).map(e => e.gallery)].flat();
  const fs = await import("node:fs");
  const missing = all.filter(u => !fs.existsSync(`public${u}`));
  if (missing.length) throw new Error("Missing photos: " + missing.join(", "));
  console.log("Detail pages filled.");
}
main().finally(() => db.$disconnect());
