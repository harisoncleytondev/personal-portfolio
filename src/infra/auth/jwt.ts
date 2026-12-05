import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

export const AUTH_COOKIE_NAME = "token";
export const AUTH_TOKEN_TTL_SECONDS = 60 * 20;

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET environment variable is not defined.");
  }
  return new TextEncoder().encode(secret);
}

export async function signAdminToken(): Promise<string> {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${AUTH_TOKEN_TTL_SECONDS}s`)
    .sign(getJwtSecret());
}

export async function verifyToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  try {
    await jwtVerify(token, getJwtSecret());
    return true;
  } catch {
    return false;
  }
}

export async function verifyRequestAuth(req: NextRequest): Promise<boolean> {
  return verifyToken(req.cookies.get(AUTH_COOKIE_NAME)?.value);
}

export async function verifyServerAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  return verifyToken(cookieStore.get(AUTH_COOKIE_NAME)?.value);
}
