const SANITY_PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "dm72j8cd";
const SANITY_DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const SANITY_API_VERSION = "2025-02-19";

export async function sanityFetch<T>(
  query: string,
  params: Record<string, string | number | boolean> = {},
  revalidateSeconds = 60,
): Promise<T | null> {
  if (!SANITY_PROJECT_ID || !SANITY_DATASET) {
    return null;
  }

  try {
    const searchParams = new URLSearchParams({ query });
    for (const [key, value] of Object.entries(params)) {
      searchParams.set(`$${key}`, JSON.stringify(value));
    }

    const url = `https://${SANITY_PROJECT_ID}.apicdn.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?${searchParams.toString()}`;

    const response = await fetch(url, {
      next: { revalidate: revalidateSeconds },
    });

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as { result?: T };
    return payload.result ?? null;
  } catch {
    return null;
  }
}
