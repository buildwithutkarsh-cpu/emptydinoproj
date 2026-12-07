import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE = "edp_session";

function getKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is not set");
  return new TextEncoder().encode(secret);
}

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 7,
};

/**
 * Create a signed session JWT for the given user.
 * Returns the token string so the caller can attach it to a NextResponse.
 */
export async function createSessionToken(user) {
  return await new SignJWT({ name: user.name || "", email: user.email })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(user.id))
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getKey());
}

/**
 * Attach the session cookie to a NextResponse.
 */
export function setSessionCookie(response, token) {
  response.cookies.set(COOKIE, token, cookieOptions);
}

/**
 * Clear the session cookie on a NextResponse.
 */
export function clearSessionCookie(response) {
  response.cookies.set(COOKIE, "", { ...cookieOptions, maxAge: 0 });
}

/**
 * Read and verify the session cookie (usable from Server Components and Route Handlers).
 */
export async function getSession() {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE)?.value;
  if (!token || !process.env.SESSION_SECRET) return null;
  try {
    const { payload } = await jwtVerify(token, getKey());
    return {
      id: 
