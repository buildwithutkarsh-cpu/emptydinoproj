import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE = "edp_session";
const key = () => new TextEncoder().encode(process.env.SESSION_SECRET || "");

export async function createSession(user) {
  const token = await new SignJWT({ name: user.name, email: user.email })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setExpirationTime("7d")
    .sign(key());
  cookies().set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function getSession() {
  const token = cookies().get(COOKIE)?.value;
  if (!token || !process.env.SESSION_SECRET) return null;
  try {
    const { payload } = await jwtVerify(token, key());
    return { id: payload.sub, name: payload.name, email: payload.email };
  } catch {
    return null;
  }
}

export function destroySession() {
  cookies().set(COOKIE, "", { path: "/", maxAge: 0 });
}
