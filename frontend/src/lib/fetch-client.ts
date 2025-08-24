import { getLocalStorage } from "@/helper/helper";

const BASE_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/api`;

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
  cache?: RequestInit["cache"] | "no-store" | "force-cache";
  next?: { revalidate?: number | false; tags?: string[] };
}

export const fetchClient = async <T>(
  endpoint: string,
  cacheOptions: Pick<FetchOptions, "cache" | "next"> = cacheForFetch,
  method: HttpMethod = "GET",
  body?: unknown,
  customHeaders: Record<string, string> = {}
): Promise<T> => {
  const headers: Record<string, string> = {
    "X-Software-ID": "ECOMMERCE",
    Accept: "application/json",
    "Content-Type": "application/json",
    ...customHeaders,
  };

  if (typeof window !== "undefined") {
    const token = getLocalStorage("token") || null;
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  const config: FetchOptions = {
    method,
    headers,
    ...cacheOptions,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);

    if (!response.ok) {
      throw new Error(
        `${response.statusText} | ${response.status}` ||
          `Request failed with status ${response.status}`
      );
    }

    return (await response.json()) as Promise<T>;
  } catch (error) {
    throw error;
  }
};

export const cacheForFetch = { next: { revalidate: 2 * 60 } };
