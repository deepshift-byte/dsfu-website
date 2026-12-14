import { getSetting } from "@/lib/settings";
import { PageHero } from "@/components/site/bits";
import { PledgeForm } from "@/components/site/Forms";

export const metadata = { title: "Donate" };

export default async function Donate({ searchParams }: { searchParams: Promise<{ a?: string; f?: string }> }) {
  const [donate, site] = await Promise.all([getSetting("donate"), getSetting("site")]);
  const sp = await searchParams;
  return (
    <>
      <PageHero title={donate.title} lead={donate.text} image="/img/dsc01244.webp" crumbs={[["Donate"]]} />
      <section className="sec"><div className="wrap split">
        <div className="pay">
          <h2>How to give</h2>
          <p className="lead">{donate.instructions}</p>
          {donate.mobileMoney ? <div className="box"><h2>Mobile Money</h2><pre>{donate.mobileMoney}</pre></div> : null}
          {donate.bank ? <div className="box"><h2>Bank transfer</h2><pre>{donate.bank}</pre></div> : null}
          {!donate.mobileMoney && !donate.bank ? <div className="box"><h2>Talk to us</h2><p>Call or WhatsApp {site.phone} or write to {site.email} and we will share our payment details.</p></div> : null}
        </div>
        <div>
          <h2 style={{ marginBottom: 16 }}>Pledge your gift</h2>
          <p style={{ marginBottom: 20, color: "var(--ink-2)" }}>Tell us what you would like to give and we will contact you to confirm it and say thank you.</p>
          <PledgeForm currency={donate.currency} amounts={donate.amounts} initialAmount={sp.a} initialFrequency={sp.f} />
        </div>
      </div></section>
    </>
  );
}
