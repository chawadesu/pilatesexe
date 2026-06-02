// Shared auth helper — verifies a Clerk session token on an incoming request.
// The secret key lives only in the CLERK_SECRET_KEY environment variable.
import { verifyToken } from "@clerk/backend";

function parseCookies(cookieHeader) {
  const result = {};
  for (const part of (cookieHeader || "").split(";")) {
    const idx = part.indexOf("=");
    if (idx < 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try { result[key] = decodeURIComponent(val); } catch { result[key] = val; }
  }
  return result;
}

// Returns the verified Clerk claims if the request carries a valid member
// session, or null otherwise. Accepts a Bearer token in the Authorization
// header OR the __session cookie sent via credentials:"include" fetches
// (allows the frontend to skip the getToken() round-trip when the cookie is
// already set from a prior session).
export async function getMember(req) {
  const header = req.headers.authorization || "";
  let token = header.startsWith("Bearer ") ? header.slice(7).trim() : null;

  if (!token) {
    const cookies = parseCookies(req.headers.cookie);
    token = cookies.__session || null;
  }

  if (!token) return null;
  try {
    return await verifyToken(token, { secretKey: process.env.CLERK_SECRET_KEY });
  } catch {
    return null;
  }
}
