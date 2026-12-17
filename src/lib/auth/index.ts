import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { repo } from "../db";
import { isSupabase } from "../env";
import type { Role, SessionUser, User } from "../types";
import { hashPassword, verifyPassword } from "./password";
import { SESSION_COOKIE, signSession, verifySession } from "./session";
import { uid } from "../text";

export async function supabaseServer() {
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          /* llamado desde un Server Component: el middleware refresca la sesión */
        }
      },
    },
  });
}

/** Crea el primer administrador en modo local a partir de variables de entorno. */
export async function ensureBootstrapAdmin(): Promise<{ ok: boolean; message?: string }> {
  if (isSupabase()) return { ok: true };
  const r = repo();
  const users = await r.listUsers();
  if (users.length) return { ok: true };
  const prod = process.env.NODE_ENV === "production";
  const email = process.env.ADMIN_EMAIL || (prod ? "" : "admin@argus360.local");
  const password = process.env.ADMIN_PASSWORD || (prod ? "" : "argus-demo-2026");
  if (!email || !password) return { ok: false, message: "Configure ADMIN_EMAIL y ADMIN_PASSWORD para crear el primer administrador." };
  await r.saveUser({
    id: uid("usr"), email, name: "Administración", role: "admin", active: true,
    passwordHash: hashPassword(password), createdAt: new Date().toISOString(),
  });
  return { ok: true };
}

export async function login(email: string, password: string): Promise<{ ok: true } | { ok: false; error: string }> {
  if (isSupabase()) {
    const sb = await supabaseServer();
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error || !data.user) return { ok: false, error: "Credenciales inválidas." };
    const profile = await repo().getUserByEmail(email);
    if (!profile?.active) {
      await sb.auth.signOut();
      return { ok: false, error: "Tu cuenta no tiene acceso al panel. Pide a un administrador que la active." };
    }
    return { ok: true };
  }
  const boot = await ensureBootstrapAdmin();
  if (!boot.ok) return { ok: false, error: boot.message! };
  const u = await repo().getUserByEmail(email);
  if (!u || !u.active || !verifyPassword(password, u.passwordHash)) return { ok: false, error: "Credenciales inválidas." };
  const token = await signSession({ sub: u.id, email: u.email, name: u.name, role: u.role });
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 12 * 3600,
  });
  return { ok: true };
}

export async function logout() {
  if (isSupabase()) await (await supabaseServer()).auth.signOut();
  const store = await cookies();
  store.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
}

export async function getSessionUser(): Promise<SessionUser | null> {
  if (isSupabase()) {
    const sb = await supabaseServer();
    const { data } = await sb.auth.getUser();
    if (!data.user?.email) return null;
    const p = await repo().getUserByEmail(data.user.email);
    if (!p?.active) return null;
    return { id: p.id, email: p.email, name: p.name || p.email, role: p.role };
  }
  const store = await cookies();
  const claims = await verifySession(store.get(SESSION_COOKIE)?.value);
  if (!claims) return null;
  // Confirmar que el usuario sigue activo y con su rol vigente.
  const u = await repo().getUserByEmail(claims.email);
  if (!u?.active) return null;
  return { id: u.id, email: u.email, name: u.name, role: u.role };
}

export class AuthError extends Error {
  constructor(public status: 401 | 403, msg: string) {
    super(msg);
  }
}

export async function requireUser(check?: (r: Role) => boolean): Promise<SessionUser> {
  const u = await getSessionUser();
  if (!u) throw new AuthError(401, "Sesión no válida.");
  if (check && !check(u.role)) throw new AuthError(403, "No tienes permiso para esta acción.");
  return u;
}

/** Alta de usuario (modo local: con contraseña; Supabase: usuario en Auth + perfil). */
export async function createUser(input: { email: string; name: string; role: Role; password?: string }): Promise<User> {
  const now = new Date().toISOString();
  if (!input.password || input.password.length < 10) throw new Error("La contraseña debe tener al menos 10 caracteres.");
  if (isSupabase()) {
    const { adminClient } = await import("../db/supabase");
    const { data, error } = await adminClient().auth.admin.createUser({
      email: input.email, password: input.password, email_confirm: true, user_metadata: { name: input.name },
    });
    if (error || !data.user) throw new Error(error?.message || "No se pudo crear el usuario.");
    const u: User = { id: data.user.id, email: input.email, name: input.name, role: input.role, active: true, createdAt: now };
    await repo().saveUser(u);
    return u;
  }
  if (await repo().getUserByEmail(input.email)) throw new Error("Ya existe un usuario con ese correo.");
  const u: User = {
    id: uid("usr"), email: input.email, name: input.name, role: input.role, active: true,
    passwordHash: hashPassword(input.password), createdAt: now,
  };
  await repo().saveUser(u);
  return u;
}
