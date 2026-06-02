// Health-check endpoint — verifies the serverless function pipeline deploys.
// Safe to keep; returns no sensitive data.
export default function handler(req, res) {
  res.status(200).json({ ok: true, service: "pilates.exe api" });
}
