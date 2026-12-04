import { NextRequest, NextResponse } from "next/server";
import { apiClient } from "@/lib/api-client";
import { backendBaseUrl } from "@/lib/backend-auth";

/** POST /api/auth/logout — proxy ke backend Flask */
export async function POST(request: NextRequest) {
  try {
    // Ambil refresh token dari cookie
    const refreshToken = request.cookies.get("refresh_token")?.value;

    // Forward ke backend (opsional, untuk invalidasi server-side)
    if (refreshToken) {
      try {
        await apiClient.post(
          `${backendBaseUrl()}/auth/logout`,
          {},
          {
            headers: {
              Authorization: `Bearer ${refreshToken}`,
            },
          },
        );
      } catch {
        // Ignore error — tetap hapus cookie di sisi client
        console.warn("Backend logout failed, proceeding with cookie cleanup");
      }
    }

    // Hapus cookies
    const res = NextResponse.json({ ok: true }, { status: 200 });
    res.cookies.delete("access_token");
    res.cookies.delete("refresh_token");

    return res;
  } catch (error: unknown) {
    console.error("Auth logout error:", error);

    // Tetap hapus cookies meski backend error
    const res = NextResponse.json({ ok: true }, { status: 200 });
    res.cookies.delete("access_token");
    res.cookies.delete("refresh_token");
    return res;
  }
}
