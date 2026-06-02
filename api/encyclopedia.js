// Gated endpoint — serves the rich exercise-detail dataset (the Encyclopedia
// content) only to authenticated members. Non-members never receive the data.
import { readFileSync } from "node:fs";
import { getMember } from "./_lib/auth.js";

// Loaded once per cold start. The .data file is server-only — it is not in the
// public static folder, so it cannot be fetched directly.
const detailJs = readFileSync(
  new URL("./_data/exercise-detail.data", import.meta.url),
  "utf8"
);

export default async function handler(req, res) {
  const member = await getMember(req);
  if (!member) {
    res.status(401).json({ error: "membership required" });
    return;
  }
  res.setHeader("Content-Type", "text/javascript; charset=utf-8");
  res.setHeader("Cache-Control", "private, no-store");
  res.status(200).send(detailJs);
}
