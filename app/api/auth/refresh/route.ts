import { NextRequest, NextResponse } from "next/server";
import { apiClient } from "@/lib/api-client";
import { env } from "@/env";

/** POST /api/auth/refresh — proxy ke FastAPI backend */
export async function POST(request: NextRequest) {
  try {
    // Ambil refresh token dari cookie atau Authorization header
    const refreshToken =
      request.cookies.get("refresh_token")?.value ??
      request.headers.get("Authorization")?.replace("Bearer ", "");

    if (!refreshToken) {
      return NextResponse.json(
        { error: "Refresh token tidak ditemukan", statusCode: 401 },
        { status: 401 },
      );
    }

    // Forward ke FastAPI backend
    const response = await apiClient.post(
      `${env.NEXT_PUBLIC_API_URL}/auth/refresh`,
      {},
      {
        headers: {
          Authorization: `Bearer ${refreshToken}`,
        },
      },
    );

    // Set httpOnly cookies baru dari response backend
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
    console.error("Auth refresh error:", error);

    // Handle axios error response
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as {
        response?: { status: number; data: { error?: string; message?: string } };
      };
      if (axiosError.response) {
        // Hapus cookie kalau refresh gagal
        const res = NextResponse.json(
          {
            error: axiosError.response.data.message ?? axiosError.response.data.error ?? "Refresh token gagal",
            statusCode: axiosError.response.status,
          },
          { status: axiosError.response.status },
        );
        res.cookies.delete("access_token");
        res.cookies.delete("refresh_token");
        return res;
      }
    }

    return NextResponse.json(
      { error: "Terjadi kesalahan server", statusCode: 500 },
      { status: 500 },
    );
  }
}