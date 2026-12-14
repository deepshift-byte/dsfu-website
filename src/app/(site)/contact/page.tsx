import { getSetting } from "@/lib/settings";
import { PageHero } from "@/components/site/bits";
import { ContactForm } from "@/components/site/Forms";

export const metadata = { title: "Contact us" };

export default async function Contact() {
  const site = await getSetting("site");
  const tel = site.phone.replace(/[^+\d]/g, "");
  return (
    <>
      <PageHero title="Talk to us" lead="Call, WhatsApp or write. We answer every message, usually within two working days." crumbs={[["Contact"]]} />
      <section className="sec"><div className="wrap ct-grid">
        <div>
          <ul className="ct-list" style={{ marginTop: 0 }}>
            {site.phone ? <li style={{ background: "var(--mist)" }}><span>Phone</span><a href={`tel:${tel}`}>{site.phone}</a></li> : null}
            {site.whatsapp ? <li style={{ background: "var(--mist)" }}><span>WhatsApp</span><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">Message us on WhatsApp</a></li> : null}
            {site.email ? <li style={{ background: "var(--mist)" }}><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></li> : null}
            <li style={{ background: "var(--mist)" }}><span>Head office</span><a href={site.mapUrl} target="_blank" rel="noopener">{site.address}</a></li>
          </ul>
        </div>
        <ContactForm />
      </div></section>
    </>
  );
}
