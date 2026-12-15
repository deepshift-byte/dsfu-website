// After `next build`, make the standalone server use the public site address for its own
// internal requests. On LiteSpeed/Passenger hosting the app listens on a socket, not on
// 0.0.0.0:3000, so the default address fails and sign-in redirects break.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const file = ".next/standalone/server.js";
if (!existsSync(file)) { console.log("patch-server: no standalone server.js, skipped"); process.exit(0); }
let s = readFileSync(file, "utf8");
const marker = "/* dsfu: public origin */";
if (!s.includes(marker)) {
  s = s.replace(
    /startServer\(\{([\s\S]*?)\}\)\.catch\(/,
    (m, inner) => `startServer({${inner}}).then(() => { ${marker} if (process.env.SITE_URL) process.env.__NEXT_PRIVATE_ORIGIN = process.env.SITE_URL.replace(/\\/$/, "") }).catch(`
  );
  if (!s.includes(marker)) { console.error("patch-server: pattern not found"); process.exit(1); }
  writeFileSync(file, s);
}
console.log("patch-server: done");
