import { NextRequest, NextResponse } from "next/server";
import {
  serverApiClient,
  backendErrorMessage,
  normalizeTokens,
} from "@/lib/backend-auth";

/** POST /api/auth/register — proxy ke backend Flask */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validasi input dasar
    const { npm, email, name, kelas, password } = body;

    if (!npm || !email || !name || !kelas || !password) {
      return NextResponse.json(
        { error: "Semua field wajib diisi", statusCode: 422 },
        { status: 422 },
      );
    }

    // Validasi NPM format (8-12 digit)
    if (!/^\d{8,12}$/.test(npm)) {
      return NextResponse.json(
        { error: "NPM harus 8–12 digit angka", statusCode: 422 },
        { status: 422 },
      );
    }

    // Validasi password minimal 8 karakter
    if (password.length < 8) {
      return NextResponse.json(
        { error: "Kata sandi minimal 8 karakter", statusCode: 422 },
        { status: 422 },
      );
    }

    // Forward ke backend Flask (serverApiClient sudah pakai INTERNAL_API_URL)
    const response = await serverApiClient.post("/auth/register", {
      npm,
      email,
      name,
      kelas,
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
    console.error("Auth register error:", error);

    // Handle axios error response
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as {
        response?: { status: number; data: unknown };
      };
      if (axiosError.response) {
        return NextResponse.json(
          {
            error:
              backendErrorMessage(axiosError.response.data) ??
              "Registrasi gagal",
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
