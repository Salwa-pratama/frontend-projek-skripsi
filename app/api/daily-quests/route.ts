import { NextRequest, NextResponse } from "next/server";
import { backendBaseUrl } from "@/lib/backend-auth";

/**
 * GET /api/daily-quests — proxy ke backend Flask `/gamification/daily-quests`.
 */
export async function GET(request: NextRequest) {
  const accessToken =
    request.cookies.get("access_token")?.value ??
    request.headers.get("Authorization")?.replace("Bearer ", "");

  if (!accessToken) {
    return NextResponse.json(
      { success: false, message: "Sesi berakhir. Silakan masuk kembali." },
      { status: 401 },
    );
  }

  try {
    const upstream = await fetch(
      `${backendBaseUrl()}/gamification/daily-quests`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      },
    );

    const text = await upstream.text();
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      data = {
        success: false,
        message: `Respons backend tidak valid (HTTP ${upstream.status}).`,
      };
      return NextResponse.json(data, { status: 502 });
    }

    if (upstream.status === 401) {
      const res = NextResponse.json(data, { status: 401 });
      res.cookies.delete("access_token");
      res.cookies.delete("refresh_token");
      return res;
    }

    return NextResponse.json(data, { status: upstream.status });
  } catch (error) {
    console.error("/api/daily-quests proxy error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Backend misi harian tidak tersedia. Coba lagi sebentar.",
      },
      { status: 502 },
    );
  }
}
