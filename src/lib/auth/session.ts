// Sesión firmada (HS256) para el modo de autenticación local.
// Compatible con el runtime Edge (middleware).
import { SignJWT, jwtVerify } from "jose";
import type { Role } from "../types";

export const SESSION_COOKIE = "ag360_session";
const DEV_SECRET = "dev-only-secret-change-me-dev-only-secret-change-me";

export function sessionSecret(): Uint8Array | null {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 32) return new TextEncoder().encode(s);
  if (process.env.NODE_ENV !== "production") return new TextEncoder().encode(DEV_SECRET);
  return null; // en producción es obligatorio
}

export interface SessionClaims {
  sub: string;
  email: string;
  name: string;
  role: Role;
}

export async function signSession(c: SessionClaims, hours = 12): Promise<string> {
  const key = sessionSecret();
  if (!key) throw new Error("SESSION_SECRET no configurado (mínimo 32 caracteres).");
  return new SignJWT({ email: c.email, name: c.name, role: c.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(c.sub)
    .setIssuedAt()
    .setExpirationTime(`${hours}h`)
    .sign(key);
}

export async function verifySession(token: string | undefined): Promise<SessionClaims | null> {
  const key = sessionSecret();
  if (!token || !key) return null;
  try {
    const { payload } = await jwtVerify(token, key, { algorithms: ["HS256"] });
    return { sub: payload.sub!, email: String(payload.email), name: String(payload.name), role: payload.role as Role };
  } catch {
    return null;
  }
}
