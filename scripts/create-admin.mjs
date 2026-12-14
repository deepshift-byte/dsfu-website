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

let pw = "";
for (let tries = 0; tries < 5; tries++) {
  const first = (await ask("New password (at least 10 characters): ")).replace(/\r$/, "");
  console.log(`  received ${first.length} characters`);
  if (first.length < 10) { console.log("  too short, try again"); continue; }
  const again = (await ask("Type it again: ")).replace(/\r$/, "");
  if (first !== again) { console.log("  the two did not match, try again"); continue; }
  pw = first; break;
}
if (!pw) { console.error("No password set. Nothing was changed."); process.exit(1); }

rl.close();
const db = new PrismaClient();
const passwordHash = await bcrypt.hash(pw, 12);
const e = email.toLowerCase();
const u = await db.user.upsert({ where: { email: e }, update: { passwordHash, role: "admin" }, create: { email: e, name, passwordHash, role: "admin" } });
console.log(`Admin account ready for ${u.email}. Sign in at /admin.`);
await db.$disconnect();
