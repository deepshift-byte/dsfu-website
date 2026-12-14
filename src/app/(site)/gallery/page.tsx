import { db } from "@/lib/db";
import { getSetting } from "@/lib/settings";
import { PageHero } from "@/components/site/bits";
import Gallery from "@/components/site/Gallery";

export const metadata = { title: "Gallery" };

export default async function GalleryPage() {
  const [home, photos] = await Promise.all([getSetting("home"), db.photo.findMany({ orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }] })]);
  return (
    <>
      <PageHero title={home.galleryTitle} lead={`${photos.length} photos from awareness days, football pitches, clinics and homes.`} image="/img/dsc01562.webp" crumbs={[["Gallery"]]} />
      <section className="sec"><div className="wrap"><Gallery photos={photos.map(p => ({ id: p.id, image: p.image, caption: p.caption, category: p.category }))} /></div></section>
    </>
  );
}
