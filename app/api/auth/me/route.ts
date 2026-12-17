import { NextRequest, NextResponse } from "next/server";
import {
  serverApiClient,
  backendErrorMessage,
  normalizeUser,
} from "@/lib/backend-auth";

/** GET /api/auth/me — proxy ke backend Flask */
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

    // Forward ke backend Flask (serverApiClient sudah pakai INTERNAL_API_URL)
    const response = await serverApiClient.get("/auth/me", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return NextResponse.json(normalizeUser(response.data), {
      status: response.status,
    });
  } catch (error: unknown) {
    console.error("Auth me error:", error);

    // Handle axios error response
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as {
        response?: { status: number; data: unknown };
      };
      if (axiosError.response) {
        // Hapus cookie kalau token invalid
        if (axiosError.response.status === 401) {
          const res = NextResponse.json(
            {
              error:
                backendErrorMessage(axiosError.response.data) ??
                "Sesi berakhir",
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
            error:
              backendErrorMessage(axiosError.response.data) ??
              "Gagal mengambil profil",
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
