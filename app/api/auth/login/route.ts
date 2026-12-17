import { NextRequest, NextResponse } from "next/server";
import {
  serverApiClient,
  backendErrorMessage,
  normalizeTokens,
} from "@/lib/backend-auth";

/** POST /api/auth/login — proxy ke backend Flask */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validasi input dasar
    const { identifier, password } = body;

    if (!identifier || !password) {
      return NextResponse.json(
        { error: "Email/NPM dan kata sandi wajib diisi", statusCode: 422 },
        { status: 422 },
      );
    }

    // Forward ke backend Flask (serverApiClient sudah pakai INTERNAL_API_URL)
    const response = await serverApiClient.post("/auth/login", {
      identifier,
      password,
    });

    const tokens = normalizeTokens(response.data);
    const res = NextResponse.json(tokens, { status: response.status });

    if (tokens.accessToken) {
      res.cookies.set("access_token", tokens.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: tokens.expiresIn, // 15 menit default
        path: "/",
      });
    }

    if (tokens.refreshToken) {
      res.cookies.set("refresh_token", tokens.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 30 * 24 * 60 * 60, // 30 hari
        path: "/",
      });
    }

    return res;
  } catch (error: unknown) {
    console.error("Auth login error:", error);

    // Handle axios error response
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as {
        response?: { status: number; data: unknown };
      };
      if (axiosError.response) {
        return NextResponse.json(
          {
            error:
              backendErrorMessage(axiosError.response.data) ?? "Login gagal",
            statusCode: axiosError.response.status,
          },
          { status: axiosError.response.status },
        );
      }
    }

    return NextResponse.json(
      { error: "Terjadi kesalahan server", statusCode: 500 },
      { status: 500 },
    );
  }
}
