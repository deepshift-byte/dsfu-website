import { db } from "@/lib/db";
import { PageHero, StoryCard } from "@/components/site/bits";

export const metadata = { title: "News" };

export default async function News() {
  const posts = await db.post.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } });
  const cols = ["sky", "sun", "mint", "coral", "pink", "tang"];
  return (
    <>
      <PageHero title="News from the foundation" lead="Updates on our work, our events and the families we walk with." crumbs={[["News"]]} />
      <section className="sec"><div className="wrap">
        {posts.length ? <div className="grid3">{posts.map((p, i) => <StoryCard key={p.id} href={`/news/${p.slug}`} image={p.image} tag={p.publishedAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} colour={cols[i % 6]} title={p.title} text={p.summary} more="Read more" />)}</div> : <p className="empty">News will appear here soon.</p>}
      </div></section>
    </>
  );
}
