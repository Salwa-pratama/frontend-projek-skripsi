import { NextRequest, NextResponse } from "next/server";
import { backendBaseUrl } from "@/lib/backend-auth";

/**
 * POST /api/run-code — proxy ke backend Flask `/execution/run`.
 *
 * Backend yang menjalankan AST analysis + sandbox subprocess.
 * Data penilaian (requiredNodes / expectedOutputSnippet) diambil dari
 * quest backend berdasarkan `chapterSlug`, bukan dari client.
 *
 * Menangani 403 no_hearts: backend mengembalikan { error: "no_hearts", ... }
 */
export async function POST(request: NextRequest) {
  const accessToken =
    request.cookies.get("access_token")?.value ??
    request.headers.get("Authorization")?.replace("Bearer ", "");

  if (!accessToken) {
    return NextResponse.json(
      {
        success: false,
        stdout: "",
        stderr: "Sesi berakhir. Silakan masuk kembali.",
        passed: false,
        feedback: "Sesi berakhir. Silakan masuk kembali.",
      },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        stdout: "",
        stderr: "Body bukan JSON yang valid.",
        passed: false,
        feedback: "Body bukan JSON yang valid.",
      },
      { status: 400 },
    );
  }

  const { code, chapterSlug } = (body ?? {}) as {
    code?: unknown;
    chapterSlug?: unknown;
  };
  if (typeof code !== "string") {
    return NextResponse.json(
      {
        success: false,
        stdout: "",
        stderr: "Parameter 'code' harus berupa string.",
        passed: false,
        feedback: "Parameter 'code' harus berupa string.",
      },
      { status: 400 },
    );
  }

  try {
    const upstream = await fetch(`${backendBaseUrl()}/execution/run`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        code,
        ...(typeof chapterSlug === "string" ? { chapterSlug } : {}),
      }),
      cache: "no-store",
    });

    const text = await upstream.text();
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      data = {
        success: false,
        stdout: "",
        stderr: `Respons backend tidak valid (HTTP ${upstream.status}).`,
        passed: false,
        feedback: "Respons backend tidak valid.",
      };
      return NextResponse.json(data, { status: 502 });
    }

    if (upstream.status === 401) {
      const res = NextResponse.json(data, { status: 401 });
      res.cookies.delete("access_token");
      res.cookies.delete("refresh_token");
      return res;
    }

    // Handle 403 no_hearts - forward the response so client can show dialog
    if (upstream.status === 403) {
      return NextResponse.json(data, { status: 403 });
    }

    return NextResponse.json(data, { status: upstream.status });
  } catch (error) {
    console.error("/api/run-code proxy error:", error);
    return NextResponse.json(
      {
        success: false,
        stdout: "",
        stderr: "Backend eksekusi tidak tersedia. Coba lagi sebentar.",
        passed: false,
        feedback: "Backend eksekusi tidak tersedia. Coba lagi sebentar.",
      },
      { status: 502 },
    );
  }
}
