import Link from "next/link";
import { getSetting } from "@/lib/settings";
import Img from "@/components/site/Img";
import { PageHero } from "@/components/site/bits";
import { PartnerForm, VolunteerForm } from "@/components/site/Forms";
import { Arrow, cv } from "@/components/site/icons";

export const metadata = { title: "Get involved" };

export default async function GetInvolved() {
  const home = await getSetting("home");
  const ways = [
    { c: "coral", t: "Donate", d: "Your gift pays for check-ups, school support and skills for mothers.", a: "Give today", h: "/donate" },
    { c: "sky", t: "Volunteer", d: "Doctors, teachers, coaches and helpers on event days are always welcome.", a: "Offer your time", h: "#volunteer" },
    { c: "mint", t: "Partner with us", d: "Hospitals, schools, companies and foundations: let’s work together.", a: "Start a partnership", h: "#partner" },
    { c: "sun", t: "Join a parents’ group", d: "Meet other families in Kampala and Gulu who understand.", a: "Find a group", h: "/contact" },
  ];
  return (
    <>
      <PageHero title={home.involvedTitle} lead={home.involvedText} image={home.involvedImage} crumbs={[["Get involved"]]} />
      <section className="sec"><div className="wrap"><div className="inv-grid">
        {ways.map(v => <Link key={v.t} className="inv" href={v.h} style={cv(v.c)}><h2>{v.t}</h2><p>{v.d}</p><span className="inv-go">{v.a} <Arrow /></span></Link>)}
      </div></div></section>
      <section className="sec sec--mist" id="volunteer"><div className="wrap split">
        <div>
          <h2 style={{ marginBottom: 16 }}>Volunteer with us</h2>
          <p className="lead" style={{ marginBottom: 24 }}>Give a few hours on an event day, coach a football session, or share your skills as a doctor, therapist or teacher.</p>
          <div className="photo-r" style={{ aspectRatio: "16/10" }}><Img src="/img/dsc01562.webp" alt="Children and volunteers on the football pitch" /></div>
        </div>
        <VolunteerForm />
      </div></section>
      <section className="sec" id="partner"><div className="wrap split">
        <div>
          <h2 style={{ marginBottom: 16 }}>Partner with us</h2>
          <p className="lead" style={{ marginBottom: 24 }}>We work with hospitals, schools, companies and foundations in Uganda and abroad. Tell us what you have in mind.</p>
          <div className="photo-r" style={{ aspectRatio: "16/10" }}><Img src="/img/dsc08488.webp" alt="Partners and families at a foundation event" /></div>
        </div>
        <PartnerForm />
      </div></section>
    </>
  );
}
