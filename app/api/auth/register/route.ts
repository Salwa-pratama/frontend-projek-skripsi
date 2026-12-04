import { NextRequest, NextResponse } from "next/server";
import { apiClient } from "@/lib/api-client";
import { env } from "@/env";

/** POST /api/auth/register — proxy ke FastAPI backend */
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

    // Forward ke FastAPI backend
    const response = await apiClient.post(`${env.NEXT_PUBLIC_API_URL}/auth/register`, {
      npm,
      email,
      name,
      kelas,
      password,
    });

    // Set httpOnly cookies dari response backend
    const res = NextResponse.json(response.data, { status: response.status });

    if (response.data.accessToken) {
      res.cookies.set("access_token", response.data.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: response.data.expiresIn ?? 900, // 15 menit default
        path: "/",
      });
    }

    if (response.data.refreshToken) {
      res.cookies.set("refresh_token", response.data.refreshToken, {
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
        response?: { status: number; data: { error?: string; message?: string } };
      };
      if (axiosError.response) {
        return NextResponse.json(
          {
            error: axiosError.response.data.message ?? axiosError.response.data.error ?? "Registrasi gagal",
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