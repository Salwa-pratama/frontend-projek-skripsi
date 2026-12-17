import { NextRequest, NextResponse } from "next/server";
import { backendBaseUrl } from "@/lib/backend-auth";

/**
 * GET /api/activity — proxy ke backend Flask `/gamification/activity`.
 * Query param: weeks (default 4)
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

  const { searchParams } = new URL(request.url);
  const weeks = searchParams.get("weeks") ?? "4";

  try {
    const upstream = await fetch(
      `${backendBaseUrl()}/gamification/activity?weeks=${encodeURIComponent(weeks)}`,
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
    console.error("/api/activity proxy error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Backend aktivitas tidak tersedia. Coba lagi sebentar.",
      },
      { status: 502 },
    );
  }
}
