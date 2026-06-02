// Gated endpoint — serves the scoliosis protocol data (concepts, LS patterns,
// 5-phase protocol) only to authenticated members.
import { readFileSync } from "node:fs";
import { getMember } from "./_lib/auth.js";

const scoliosisData = readFileSync(
  new URL("./_data/scoliosis.json", import.meta.url),
  "utf8"
);

export default async function handler(req, res) {
  const member = await getMember(req);
  if (!member) {
    res.status(401).json({ error: "membership required" });
    return;
  }
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "private, no-store");
  res.status(200).send(scoliosisData);
}
