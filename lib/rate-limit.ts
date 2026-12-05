import { NextRequest } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

let loginRatelimit: Ratelimit | null | undefined;

export function getLoginRatelimit(): Ratelimit | null {
  if (loginRatelimit !== undefined) return loginRatelimit;

  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;

  if (!url || !token) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("Upstash Redis não está configurado.");
    }
    loginRatelimit = null;
    return loginRatelimit;
  }

  loginRatelimit = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(5, "15 m"),
    prefix: "ratelimit:login",
  });

  return loginRatelimit;
}

export function getClientIp(req: NextRequest): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  const firstIp = forwardedFor?.split(",")[0]?.trim();

  return firstIp || req.headers.get("x-real-ip") || "unknown";
}
