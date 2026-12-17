import { NextRequest, NextResponse } from "next/server";
import {
  serverApiClient,
  backendErrorMessage,
  normalizeTokens,
} from "@/lib/backend-auth";

/** POST /api/auth/refresh — proxy ke backend Flask */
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

    // Forward ke backend Flask (serverApiClient sudah pakai INTERNAL_API_URL)
    const response = await serverApiClient.post(
      "/auth/refresh",
      {},
      {
        headers: {
          Authorization: `Bearer ${refreshToken}`,
        },
      },
    );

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
    console.error("Auth refresh error:", error);

    // Handle axios error response
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as {
        response?: { status: number; data: unknown };
      };
      if (axiosError.response) {
        // Hapus cookie kalau refresh gagal
        const res = NextResponse.json(
          {
            error:
              backendErrorMessage(axiosError.response.data) ??
              "Refresh token gagal",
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
