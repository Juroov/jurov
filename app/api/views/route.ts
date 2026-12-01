const responseHeaders = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  const fetchSite = request.headers.get("Sec-Fetch-Site");
  if (fetchSite && fetchSite !== "same-origin") {
    return new Response(null, { status: 403, headers: responseHeaders });
  }

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) {
    return new Response(null, { status: 503, headers: responseHeaders });
  }

  try {
    const response = await fetch(new URL("/incr/jurov:page-views", url), {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });

    if (response.ok) {
      const { result } = await response.json();
      if (Number.isSafeInteger(result) && result > 0) {
        return Response.json({ views: result }, { headers: responseHeaders });
      }
    }
  } catch {
    return new Response(null, { status: 503, headers: responseHeaders });
  }

  return new Response(null, { status: 503, headers: responseHeaders });
}
