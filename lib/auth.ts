import { NextRequest } from "next/server";
import { jwtVerify, SignJWT } from "jose";
import bcrypt from "bcryptjs";

export const SESSION_COOKIE = "admin_session";

const getSecret = () => {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("AUTH_SECRET não está configurada.");
  }

  return new TextEncoder().encode(secret);
};

export async function verifyPassword(password: unknown): Promise<boolean> {
  const hash = process.env.ADMIN_PASSWORD_HASH;

  if (!hash) {
    throw new Error("ADMIN_PASSWORD_HASH não está configurada.");
  }

  if (typeof password !== "string" || !password) return false;

  return bcrypt.compare(password, hash);
}

export async function verifyToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  try {
    await jwtVerify(token, getSecret(), { algorithms: ["HS256"] });
    return true;
  } catch {
    return false;
  }
}

export async function isAuthenticated(req: NextRequest): Promise<boolean> {
  const session = req.cookies.get(SESSION_COOKIE)?.value;
  return verifyToken(session);
}

export function isSameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");

  if (!origin || !host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function createToken(): Promise<string> {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(getSecret());
}
