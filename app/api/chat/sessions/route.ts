import { NextRequest, NextResponse } from "next/server";
import { serverApiClient } from "@/lib/backend-auth";

/** GET /api/chat/sessions — proxy ke Flask backend */
export async function GET(request: NextRequest) {
  try {
    const accessToken =
      request.cookies.get("access_token")?.value ??
      request.headers.get("Authorization")?.replace("Bearer ", "");

    if (!accessToken) {
      return NextResponse.json(
        {
          success: false,
          error: { code: "unauthorized", message: "Tidak terautentikasi" },
        },
        { status: 401 },
      );
    }

    const response = await serverApiClient.get("/chat/sessions", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    return NextResponse.json(response.data, { status: response.status });
  } catch (error: unknown) {
    console.error("Chat list sessions error:", error);

    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as {
        response?: {
          status: number;
          data: {
            success?: boolean;
            error?: { code: string; message: string };
          };
        };
      };
      if (axiosError.response) {
        if (axiosError.response.status === 401) {
          const res = NextResponse.json(
            {
              success: false,
              error: { code: "unauthorized", message: "Sesi berakhir" },
            },
            { status: 401 },
          );
          res.cookies.delete("access_token");
          res.cookies.delete("refresh_token");
          return res;
        }
        return NextResponse.json(axiosError.response.data, {
          status: axiosError.response.status,
        });
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: { code: "internal_error", message: "Terjadi kesalahan server" },
      },
      { status: 500 },
    );
  }
}

/** POST /api/chat/sessions — proxy ke Flask backend */
export async function POST(request: NextRequest) {
  try {
    const accessToken =
      request.cookies.get("access_token")?.value ??
      request.headers.get("Authorization")?.replace("Bearer ", "");

    if (!accessToken) {
      return NextResponse.json(
        {
          success: false,
          error: { code: "unauthorized", message: "Tidak terautentikasi" },
        },
        { status: 401 },
      );
    }

    const body = await request.json();

    const response = await serverApiClient.post("/chat/sessions", body, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    return NextResponse.json(response.data, { status: response.status });
  } catch (error: unknown) {
    console.error("Chat create session error:", error);

    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as {
        response?: {
          status: number;
          data: {
            success?: boolean;
            error?: { code: string; message: string };
          };
        };
      };
      if (axiosError.response) {
        return NextResponse.json(axiosError.response.data, {
          status: axiosError.response.status,
        });
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: { code: "internal_error", message: "Terjadi kesalahan server" },
      },
      { status: 500 },
    );
  }
}
