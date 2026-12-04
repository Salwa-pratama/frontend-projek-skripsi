import { NextRequest, NextResponse } from "next/server";
import { apiClient } from "@/lib/api-client";
import { backendBaseUrl } from "@/lib/backend-auth";

interface BackendData {
  ok?: boolean;
  regenerated?: number;
  chapters?: number;
  sections?: number;
  status?: string;
  changed?: string[];
  [key: string]: unknown;
}

/**
 * POST /api/admin/corpus/resync
 *
 * Proxy ke backend Flask: POST /admin/corpus/resync (admin only).
 * Halaman admin corpus Budi tidak punya login, jadi kredensial admin backend
 * diambil dari env server-side (INTERNAL_ADMIN_EMAIL / INTERNAL_ADMIN_PASSWORD).
 * Author header langsung juga didukung sebagai alternatif.
 *
 * Body opsional: { slug?: string } — kosong = semua bab.
 * Response (kontrak Budi): { ok, regenerated, chapters }
 */
export async function POST(request: NextRequest) {
  let body: { slug?: string } = {};
  try {
    body = await request.json();
  } catch {
    // body tidak wajib
  }
  const slug = typeof body.slug === "string" && body.slug.trim() ? body.slug.trim() : undefined;

  try {
    let accessToken = request.headers
      .get("Authorization")
      ?.replace(/^Bearer\s+/i, "")
      ?.trim();

    if (
      !accessToken &&
      process.env.INTERNAL_ADMIN_EMAIL &&
      process.env.INTERNAL_ADMIN_PASSWORD
    ) {
      const adminLogin = await apiClient.post(`${backendBaseUrl()}/auth/login`, {
        identifier: process.env.INTERNAL_ADMIN_EMAIL,
        password: process.env.INTERNAL_ADMIN_PASSWORD,
      });
      accessToken =
        adminLogin.data?.data?.access_token ??
        adminLogin.data?.accessToken ??
        undefined;
    }

    if (!accessToken) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Admin token tidak tersedia. Set INTERNAL_ADMIN_EMAIL dan INTERNAL_ADMIN_PASSWORD di env frontend.",
        },
        { status: 401 },
      );
    }

    const response = await apiClient.post(
      `${backendBaseUrl()}/admin/corpus/resync`,
      slug ? { slug } : {},
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        timeout: 180_000, // hitung ulang embeddings 31 section ribut beberapa detik
      },
    );

    const data: BackendData = response.data?.data ?? response.data ?? {};
    return NextResponse.json(
      {
        ok: Boolean(data.ok ?? response.status < 300),
        regenerated: data.regenerated ?? 0,
        chapters: data.chapters ?? 0,
        sections: data.sections ?? 0,
        detail: data,
      },
      { status: 200 },
    );
  } catch (error: unknown) {
    console.error("Corpus resync proxy error:", error);
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as {
        response?: { status: number; data: unknown };
      };
      const axiosData = axiosError.response?.data as
        | { error?: { message?: string } | string }
        | undefined;
      const message =
        typeof axiosData?.error === "string"
          ? axiosData.error
          : axiosData?.error?.message ?? "Sinkronisasi gagal";
      return NextResponse.json(
        { ok: false, regenerated: 0, chapters: 0, error: message },
        { status: 200 },
      );
    }
    return NextResponse.json(
      { ok: false, regenerated: 0, chapters: 0, error: "Terjadi kesalahan server" },
      { status: 200 },
    );
  }
}
