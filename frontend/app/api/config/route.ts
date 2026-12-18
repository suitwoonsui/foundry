import { NextResponse } from "next/server";

// Frontend proxy: keep the browser same-origin (Shooter pattern).
// This route forwards to the Foundry backend which forwards to the Platform.

function getFoundryBackendBaseUrl(): string {
  // Allow override for deployments.
  const explicit = process.env.FOUNDRY_BACKEND_URL || process.env.NEXT_PUBLIC_FOUNDRY_BACKEND_URL;
  if (explicit && explicit.trim()) return explicit.trim().replace(/\/+$/, "");
  return "http://localhost:3002";
}

export async function GET(request: Request) {
  const incoming = new URL(request.url);
  const upstream = new URL(`${getFoundryBackendBaseUrl()}/api/config`);

  // Preserve ecosystemId pass-through if present.
  const ecosystemId = incoming.searchParams.get("ecosystemId");
  if (ecosystemId) upstream.searchParams.set("ecosystemId", ecosystemId);

  let res: Response;
  try {
    res = await fetch(upstream.toString(), {
      method: "GET",
      headers: {
        // Forward a minimal set of headers; the backend will attach Corridor + platform auth.
        ...(request.headers.get("user-agent") ? { "user-agent": request.headers.get("user-agent")! } : {}),
      },
      cache: "no-store",
    });
  } catch {
    // The backend is not reachable. Answer with JSON so the browser never has
    // to parse an HTML error page and show a raw exception in the header.
    return NextResponse.json(
      {
        success: false,
        error: `Foundry backend is unreachable at ${getFoundryBackendBaseUrl()}.`,
      },
      { status: 503 },
    );
  }

  const text = await res.text();
  return new NextResponse(text, {
    status: res.status,
    headers: {
      "content-type": res.headers.get("content-type") || "application/json",
    },
  });
}

