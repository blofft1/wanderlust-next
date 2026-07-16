// lib/auth.ts
import { cookies } from "next/headers";

// --- Mock "user database" -------------------------------------------------
// In a real app this is a real database with HASHED passwords. Never store
// plaintext passwords. This is a lab simplification only.
export type User = { username: string; name: string };

const USERS: Record<string, { password: string; name: string }> = {
  ada: { password: "lovelace", name: "Ada" },
  grace: { password: "hopper", name: "Grace" },
};

export function checkCredentials(username: string, password: string): User | null {
  const record = USERS[username];
  if (record && record.password === password) return { username, name: record.name };
  return null;
}

// --- Per-user saved trips (in memory) -------------------------------------
// Resets whenever the dev server restarts. In a real app this is a database
// table keyed by user id. That "it needs a database + a server" fact is the
// whole point of this lab.
const savedTrips: Record<string, Set<string>> = {
  ada: new Set(["fjords-of-norway"]),
  grace: new Set(["streets-of-lisbon"]),
};

export function getSavedTrips(username: string): string[] {
  return Array.from(savedTrips[username] ?? []);
}

export function toggleSavedTrip(username: string, slug: string) {
  savedTrips[username] ??= new Set();
  if (savedTrips[username].has(slug)) savedTrips[username].delete(slug);
  else savedTrips[username].add(slug);
}

// --- Session cookie helpers -----------------------------------------------
// Next.js 16: cookies() is ASYNC and must be awaited.
const SESSION_COOKIE = "wanderlust_session";

export async function createSession(username: string) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, username, {
    httpOnly: true,     // JS in the browser can't read it (mitigates XSS theft)
    sameSite: "lax",    // basic CSRF hardening
    path: "/",
    maxAge: 60 * 60 * 24, // 1 day
  });
}

export async function getSessionUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const username = cookieStore.get(SESSION_COOKIE)?.value;
  if (!username) return null;
  const record = USERS[username];
  return record ? { username, name: record.name } : null;
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}