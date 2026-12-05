import { NextRequest, NextResponse } from "next/server";
import { createToken, SESSION_COOKIE, verifyPassword } from "@/lib/auth";
import { getClientIp, getLoginRatelimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    const ratelimit = getLoginRatelimit();
    const ip = getClientIp(req);

    if (ratelimit) {
      const { success, reset } = await ratelimit.limit(ip);

      if (!success) {
        const retryAfter = Math.max(Math.ceil((reset - Date.now()) / 1000), 1);
        return NextResponse.json(
          { error: "Muitas tentativas. Tente novamente mais tarde." },
          { status: 429, headers: { "Retry-After": String(retryAfter) } },
        );
      }
    }

    const body = await req.json().catch(() => null);
    const password = body?.password;

    if (!(await verifyPassword(password))) {
      return NextResponse.json({ error: "Senha inválida" }, { status: 401 });
    }

    if (ratelimit) {
      await ratelimit.resetUsedTokens(ip);
    }

    const response = NextResponse.json({ ok: true });
    const token = await createToken();

    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
