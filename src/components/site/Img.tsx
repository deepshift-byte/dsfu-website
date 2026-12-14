/* Plain img: uploads are already resized to WebP on the way in, and may live on S3 or locally. */
export default function Img({ src, alt = "", className, eager, w = 1600, h = 1200 }: { src: string; alt?: string; className?: string; eager?: boolean; w?: number; h?: number }) {
  if (!src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} width={w} height={h} loading={eager ? "eager" : "lazy"} decoding="async" />;
}
