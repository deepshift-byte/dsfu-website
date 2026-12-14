"use server";
import { headers } from "next/headers";
import { z } from "zod";
import { db } from "@/lib/db";
import { limited } from "@/lib/ratelimit";
import { notifyTeam } from "@/lib/mail";

export type FormState = { ok?: boolean; message?: string; errors?: Record<string, string> };

const KINDS = ["contact", "volunteer", "partner", "donate", "newsletter"] as const;

const schema = z.object({
  kind: z.enum(KINDS),
  name: z.string().trim().max(120).default(""),
  email: z.string().trim().max(200).default(""),
  phone: z.string().trim().max(40).default(""),
  topic: z.string().trim().max(120).default(""),
  message: z.string().trim().max(5000).default(""),
  organisation: z.string().trim().max(160).default(""),
  amount: z.string().trim().max(40).default(""),
  frequency: z.string().trim().max(20).default(""),
});

const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

export async function submitForm(_prev: FormState, fd: FormData): Promise<FormState> {
  // honeypot: real people never fill this hidden field
  if (String(fd.get("website") || "")) return { ok: true, message: "Thank you. We have your message." };
  const raw = Object.fromEntries([...fd.entries()].filter(([k]) => !k.startsWith("$")).map(([k, v]) => [k, String(v)]));
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return { ok: false, message: "Something in the form is not right. Check it and try again." };
  const d = parsed.data;

  const errors: Record<string, string> = {};
  if (d.kind !== "newsletter" && !d.name) errors.name = "Tell us your name.";
  if (d.kind === "newsletter") { if (!emailOk(d.email)) errors.email = "Enter an email address, like name@example.com."; }
  else if (!d.email && !d.phone) errors.email = "Give us an email address or a phone number so we can reply.";
  else if (d.email && !emailOk(d.email)) errors.email = "That email address looks incomplete.";
  if (d.kind === "contact" && !d.message) errors.message = "Write a short message.";
  if (Object.keys(errors).length) return { ok: false, message: "Fix the highlighted fields and send again.", errors };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "local";
  if (await limited(`form:${ip}`, 6, 10)) return { ok: false, message: "You have sent several messages in a short time. Wait a few minutes and try again." };

  if (d.kind === "newsletter") {
    const exists = await db.submission.findFirst({ where: { kind: "newsletter", email: d.email } });
    if (exists) return { ok: true, message: "You are already on our list. Thank you." };
  }

  const topic = d.topic || { contact: "Question", volunteer: "Volunteer", partner: "Partnership", donate: "Donation", newsletter: "Newsletter sign-up" }[d.kind];
  const meta: Record<string, string> = {};
  if (d.organisation) meta.organisation = d.organisation;
  if (d.amount) meta.amount = d.amount;
  if (d.frequency) meta.frequency = d.frequency;
  const extra = Object.entries(meta).map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`).join("\n");
  const sub = await db.submission.create({
    data: { kind: d.kind, name: d.name, email: d.email, phone: d.phone, topic, message: [d.message, extra].filter(Boolean).join("\n\n"), meta, ip },
  });
  try { await notifyTeam(sub); } catch { /* the message is saved even if email fails */ }

  const thanks: Record<string, string> = {
    contact: "Thank you. Your message has reached our team and we will reply soon, usually within two working days.",
    volunteer: "Thank you for offering your time. Our volunteer coordinator will contact you.",
    partner: "Thank you. Our team will be in touch to talk about working together.",
    donate: "Thank you. We have your pledge and will contact you to confirm your gift.",
    newsletter: "You are on the list. Look out for our next update.",
  };
  return { ok: true, message: thanks[d.kind] };
}
