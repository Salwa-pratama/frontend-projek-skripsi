import { NextRequest, NextResponse } from "next/server";
import { backendBaseUrl } from "@/lib/backend-auth";

/**
 * POST /api/store/purchase — proxy ke backend Flask `/store/purchase`.
 * Meneruskan body JSON (item_slug, idempotency_key).
 */
export async function POST(request: NextRequest) {
  const accessToken =
    request.cookies.get("access_token")?.value ??
    request.headers.get("Authorization")?.replace("Bearer ", "");

  if (!accessToken) {
    return NextResponse.json(
      { success: false, message: "Sesi berakhir. Silakan masuk kembali." },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Body bukan JSON yang valid." },
      { status: 400 },
    );
  }

  const { item_slug, idempotency_key } = (body ?? {}) as {
    item_slug?: unknown;
    idempotency_key?: unknown;
  };

  if (typeof item_slug !== "string" || !item_slug) {
    return NextResponse.json(
      { success: false, message: "Parameter 'item_slug' wajib diisi." },
      { status: 400 },
    );
  }
  if (typeof idempotency_key !== "string" || !idempotency_key) {
    return NextResponse.json(
      { success: false, message: "Parameter 'idempotency_key' wajib diisi." },
      { status: 400 },
    );
  }

  try {
    const upstream = await fetch(`${backendBaseUrl()}/store/purchase`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ item_slug, idempotency_key }),
      cache: "no-store",
    });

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
    console.error("/api/store/purchase proxy error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Backend toko tidak tersedia. Coba lagi sebentar.",
      },
      { status: 502 },
    );
  }
}
