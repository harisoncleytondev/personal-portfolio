import { NextRequest, NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  AUTH_TOKEN_TTL_SECONDS,
  signAdminToken,
} from "@/infra/auth/jwt";
import { loginSchema } from "@/features/auth/schemas/login.schema";

export async function POST(req: NextRequest) {
  try {
    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return NextResponse.json({ message: "Body inválido" }, { status: 400 });
    }

    const parsed = loginSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ message: "Credenciais inválidas." }, { status: 400 });
    }

    const { username, password } = parsed.data;

    if (!process.env.LOGIN_USER || !process.env.LOGIN_PASS) {
      return NextResponse.json(
        { message: "Credenciais ADMIN não salvas." },
        { status: 500 }
      );
    }

    if (
      username !== process.env.LOGIN_USER ||
      password !== process.env.LOGIN_PASS
    ) {
      return NextResponse.json(
        { message: "Credenciais inválidas." },
        { status: 401 }
      );
    }

    if (!process.env.JWT_SECRET) {
      return NextResponse.json(
        { message: "JWT_SECRET não definido." },
        { status: 500 }
      );
    }

    const token = await signAdminToken();

    const res = NextResponse.json({ authenticated: true });
    res.cookies.set(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      maxAge: AUTH_TOKEN_TTL_SECONDS,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    return res;
  } catch (error) {
    console.error("Failed to authenticate user:", error);
    return NextResponse.json({ message: "Erro ao validar." }, { status: 500 });
  }
}
