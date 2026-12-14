// Creates (or resets) an admin account from the server's terminal.
// Usage: node scripts/create-admin.mjs you@example.org "Your Name"
// It asks for the password without showing it, so the password never appears in files or chat.
import { createInterface } from "node:readline";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const [email, name = "Admin"] = process.argv.slice(2);
if (!email || !email.includes("@")) { console.error("Give an email address: node scripts/create-admin.mjs you@example.org \"Your Name\""); process.exit(1); }

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY });
let hide = false;
const write = rl._writeToOutput.bind(rl);
rl._writeToOutput = s => { if (!hide) write(s); };
const lines = rl[Symbol.asyncIterator]();
async function ask(q) {
  process.stdout.write(q); hide = true;
  const { value } = await lines.next();
  hide = false; process.stdout.write("\n");
  return value ?? "";
}

const pw = await ask("New password (at least 10 characters): ");
if (pw.length < 10) { console.error("Too short. Nothing was changed."); process.exit(1); }
const again = await ask("Type it again: ");
if (pw !== again) { console.error("The two passwords are different. Nothing was changed."); process.exit(1); }

rl.close();
const db = new PrismaClient();
const passwordHash = await bcrypt.hash(pw, 12);
const e = email.toLowerCase();
const u = await db.user.upsert({ where: { email: e }, update: { passwordHash, role: "admin" }, create: { email: e, name, passwordHash, role: "admin" } });
console.log(`Admin account ready for ${u.email}. Sign in at /admin.`);
await db.$disconnect();
