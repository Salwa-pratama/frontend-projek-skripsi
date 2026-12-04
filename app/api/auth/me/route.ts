import { NextRequest, NextResponse } from "next/server";
import { apiClient } from "@/lib/api-client";
import { env } from "@/env";

/** GET /api/auth/me — proxy ke FastAPI backend */
export async function GET(request: NextRequest) {
  try {
    // Ambil access token dari cookie atau Authorization header
    const accessToken =
      request.cookies.get("access_token")?.value ??
      request.headers.get("Authorization")?.replace("Bearer ", "");

    if (!accessToken) {
      return NextResponse.json(
        { error: "Tidak terautentikasi", statusCode: 401 },
        { status: 401 },
      );
    }

    // Forward ke FastAPI backend
    const response = await apiClient.get(`${env.NEXT_PUBLIC_API_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return NextResponse.json(response.data, { status: response.status });
  } catch (error: unknown) {
    console.error("Auth me error:", error);

    // Handle axios error response
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as {
        response?: { status: number; data: { error?: string; message?: string } };
      };
      if (axiosError.response) {
        // Hapus cookie kalau token invalid
        if (axiosError.response.status === 401) {
          const res = NextResponse.json(
            {
              error: axiosError.response.data.message ?? axiosError.response.data.error ?? "Sesi berakhir",
              statusCode: 401,
            },
            { status: 401 },
          );
          res.cookies.delete("access_token");
          res.cookies.delete("refresh_token");
          return res;
        }
        return NextResponse.json(
          {
            error: axiosError.response.data.message ?? axiosError.response.data.error ?? "Gagal mengambil profil",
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