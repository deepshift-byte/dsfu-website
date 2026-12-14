import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { getResource } from "@/lib/admin/resources";
import { imageLibrary } from "@/lib/admin/media";
import { deleteItem, duplicateItem } from "@/app/admin/actions";
import ItemForm from "@/components/admin/ItemForm";
import ConfirmDelete from "@/components/admin/ConfirmDelete";

type P = { params: Promise<{ res: string; id: string }>; searchParams: Promise<{ copied?: string }> };

export default async function Edit({ params, searchParams }: P) {
  const { copied } = await searchParams;
  await requireUser();
  const { res: key, id } = await params;
  const res = getResource(key);
  if (!res) notFound();
  const isNew = id === "new";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const item = isNew ? null : await (db as any)[res.model].findUnique({ where: { id } });
  if (!isNew && !item) notFound();
  const values: Record<string, string | boolean | number | string[]> = {};
  for (const f of res.fields) {
    const v = item?.[f.name];
    values[f.name] = f.type === "gallery" ? (Array.isArray(v) ? v : []) : v instanceof Date ? v.toISOString().slice(0, 10) : v ?? (f.type === "bool" ? (f.name === "published") : f.type === "colour" ? "sun" : f.type === "select" ? f.options?.[0][0] ?? "" : "");
  }
  const library = await imageLibrary();
  const href = item && res.publicPath?.(item);
  return (
    <>
      <div className="ad-top">
        <div><p><Link href={`/admin/content/${res.key}`}>{res.label}</Link></p><h1>{isNew ? `Add ${res.singular}` : `Edit ${res.singular}`}</h1></div>
        <div className="ad-row">
          {href ? <a className="ad-btn ad-btn--soft" href={href} target="_blank" rel="noopener">View on the website</a> : null}
          {!isNew ? <form action={duplicateItem}><input type="hidden" name="_res" value={res.key} /><input type="hidden" name="_id" value={id} /><button className="ad-btn ad-btn--line">Make a copy</button></form> : null}
          {!isNew ? <ConfirmDelete action={deleteItem} fields={{ _res: res.key, _id: id }} label={`Delete this ${res.singular}`} /> : null}
        </div>
      </div>
      {copied ? <p className="note note--ok" style={{ marginBottom: 14 }}>Copy made. It is hidden from the website until you tick “Show on the website” and save.</p> : null}
      <ItemForm res={res.key} id={isNew ? "" : id} fields={res.fields} values={values} library={library} />
    </>
  );
}
