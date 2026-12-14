import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deleteMedia } from "@/app/admin/actions";
import BulkUpload from "@/components/admin/BulkUpload";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import CopyUrl from "@/components/admin/CopyUrl";

export const metadata = { title: "Media library" };

export default async function Media() {
  await requireUser();
  const media = await db.media.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <div className="ad-top"><div><h1>Media library</h1><p>Every photo you upload. Pick them from any photo field, or copy a link to use in page text.</p></div></div>
      <BulkUpload gallery={false} />
      {media.length ? (
        <div className="media-grid">
          {media.map(m => (
            <figure key={m.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.url} alt={m.name} loading="lazy" />
              <figcaption><span title={m.name}>{m.name}</span><span className="ad-row" style={{ gap: 4, flexWrap: "nowrap" }}><CopyUrl url={m.url} /><ConfirmDelete action={deleteMedia} fields={{ id: m.id }} /></span></figcaption>
            </figure>
          ))}
        </div>
      ) : <div className="ad-card"><p>No uploads yet. The photos from the old website are still available in every “Choose from library” button.</p></div>}
    </>
  );
}
