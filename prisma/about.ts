// Adds the editable "About us" page if it is missing. Content only restates facts from the original website.
import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
const body = `Down Syndrome Foundation Uganda began its work in **2005**, with families of children with Down syndrome in Kampala. Too many of these children grow up hidden, without the health care or schooling they need, and their parents often face that alone.

We work beside those families. Today we run support groups in **Kampala and Gulu**, arrange health checks and referrals, help children into school, raise awareness across Uganda and give children the chance to play sport, make music and dance.

## How we work

- **Health:** check-ups, referrals and heart surgery through partners such as Chain of Hope.
- **School:** schools that welcome our children, and parents who can teach at home.
- **Awareness:** walks, campaigns and a whole month each October.
- **Advocacy:** in 2014 we became a founder member of the Africa Down Syndrome Network.
- **Skills and income:** crafts, bee keeping and small projects so families can earn a living.
- **Sport and fun:** football, music, art and dance, because every child has the right to play.

## Friends near and far

Since 2009 Uganda Spirit USA has stood with us, and today hospitals, networks and foundations in Uganda and around the world support the work.`;

async function main() {
  await db.page.upsert({
    where: { slug: "about" },
    create: { slug: "about", title: "Beside Uganda’s families since 2005", summary: "Health care, school, sport, skills and a community that understands, for every child with Down syndrome.", body, image: "/img/dsc01582.webp" },
    update: {},
  });
  console.log("about page ready");
}
main().finally(() => db.$disconnect());
