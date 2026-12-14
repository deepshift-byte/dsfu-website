import Link from "next/link";
export default function NotFound() {
  return (
    <section className="nf"><div className="wrap">
      <h1>We could not find that page</h1>
      <p className="lead" style={{ margin: "0 auto" }}>It may have moved, or the link may be wrong. Try the home page or the menu above.</p>
      <div className="acts"><Link className="btn btn--blue" href="/">Go to the home page</Link><Link className="btn btn--soft" href="/contact">Contact us</Link></div>
    </div></section>
  );
}
