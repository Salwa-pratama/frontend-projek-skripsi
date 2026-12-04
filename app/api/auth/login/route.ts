import { NextRequest, NextResponse } from "next/server";
import { apiClient } from "@/lib/api-client";
import { env } from "@/env";

/** POST /api/auth/login — proxy ke FastAPI backend */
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

    // Forward ke FastAPI backend
    const response = await apiClient.post(`${env.NEXT_PUBLIC_API_URL}/auth/login`, {
      identifier,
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
    console.error("Auth login error:", error);

    // Handle axios error response
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as {
        response?: { status: number; data: { error?: string; message?: string } };
      };
      if (axiosError.response) {
        return NextResponse.json(
          {
            error: axiosError.response.data.message ?? axiosError.response.data.error ?? "Login gagal",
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