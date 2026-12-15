import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getSetting } from "@/lib/settings";
import { SETTINGS_SECTIONS } from "@/lib/admin/settings-fields";
import { imageLibrary } from "@/lib/admin/media";
import SettingsForm from "@/components/admin/SettingsForm";
import MenuBuilder from "@/components/admin/MenuBuilder";
import FooterBuilder from "@/components/admin/FooterBuilder";
import SmtpForm from "@/components/admin/SmtpForm";

type P = { params: Promise<{ section: string }> };
const TITLES: Record<string, string> = { nav: "Header menu", footer: "Footer", email: "Email (SMTP)" };
export async function generateMetadata({ params }: P) { const s = (await params).section; return { title: TITLES[s] || SETTINGS_SECTIONS[s]?.title || "Settings" }; }

export default async function SettingsPage({ params }: P) {
  const user = await requireUser();
  const { section } = await params;
  if (section === "nav") {
    const [nav, library] = await Promise.all([getSetting("nav"), imageLibrary()]);
    return (<><div className="ad-top"><div><h1>Header menu</h1><p>The menu at the top of every page. Items with links underneath open a large panel on computers and a list on phones.</p></div></div><MenuBuilder initial={nav} library={library} /></>);
  }
  if (section === "footer") {
    const footer = await getSetting("footer");
    return (<><div className="ad-top"><div><h1>Footer</h1><p>The link columns and text at the bottom of every page. Contact details come from Site details.</p></div></div><FooterBuilder initial={footer} /></>);
  }
  if (section === "email") {
    if (user.role !== "admin") return <p className="note note--bad">Only administrators can change email settings.</p>;
    const smtp = await getSetting("smtp");
    return (<><div className="ad-top"><div><h1>Email (SMTP)</h1><p>Connect a mailbox so the website can email you about new messages, and so you can reply and send emails from the admin.</p></div></div>
      <SmtpForm initial={{ host: smtp.host, port: smtp.port, secure: smtp.secure, user: smtp.user, hasPassword: Boolean(smtp.passwordEnc), fromName: smtp.fromName, fromEmail: smtp.fromEmail, notifyTo: smtp.notifyTo, imapHost: smtp.imapHost, imapPort: smtp.imapPort }} /></>);
  }
  const sec = SETTINGS_SECTIONS[section];
  if (!sec) notFound();
  const [values, library] = await Promise.all([getSetting(section as "site"), imageLibrary()]);
  return (<><div className="ad-top"><div><h1>{sec.title}</h1><p>{sec.intro}</p></div></div><SettingsForm sectionKey={section} fields={sec.fields} values={values as unknown as Record<string, unknown>} library={library} /></>);
}
