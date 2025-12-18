type FetchOpts = {
    page?: number;
    perPage?: number;
    q?: string;
    category?: string;
    fetchPath?: string;
    signal?: AbortSignal;
    auth?: boolean;
    [k: string]: any;
};

export type Category = {
    id: string;
    name: string;
};

export type Popup = {
    id: string;
    title: string;
    message: string;
    mediaPrimary: string | null;
    mediaSecondary: string | null;
    backgroundImage: string;
    startDate: string;
    endDate: string | null;
    isActive: boolean;
};

export const API_BASE: string =
    (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
    (import.meta.env.VITE_API_URL as string | undefined) ??
    "http://localhost:5000";

export function getToken(): string | null {
    try {
        return localStorage.getItem("admin_token");
    } catch {
        return null;
    }
}

export function saveToken(token: string | null) {
    try {
        if (token == null) localStorage.removeItem("admin_token");
        else localStorage.setItem("admin_token", token);
    } catch { }
}

export function clearToken() {
    try {
        localStorage.removeItem("admin_token");
    } catch { }
}

function buildHeaders(init: RequestInit, auth?: boolean) {
    const headers: Record<string, string> = {};

    if (init.headers) {
        Object.assign(headers, init.headers as Record<string, string>);
    }

    if (init.body && !(init.body instanceof FormData) && !headers["Content-Type"]) {
        headers["Content-Type"] = "application/json";
    }

    if (auth) {
        const token = getToken();
        if (token) headers["Authorization"] = `Bearer ${token}`;
    }

    return headers;
}

export function buildUrl(pathOrUrl: string) {
    const s = String(pathOrUrl || "").trim();
    if (!s) return API_BASE;
    if (/^https?:\/\//i.test(s)) return s;
    const base = API_BASE.replace(/\/+$/, "");
    if (!s.startsWith("/")) return `${base}/${s}`;
    return `${base}${s}`;
}

export async function apiFetch(
    input: string,
    init: RequestInit = {},
    opts: { auth?: boolean } = {}
) {
    const url = buildUrl(input);
    const headers = buildHeaders(init, opts.auth);

    const res = await fetch(url, {
        ...init,
        headers,
    });

    const contentType = res.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");

    if (!res.ok) {
        const body = isJson
            ? await res.json().catch(() => null)
            : await res.text().catch(() => null);

        const bodyMessage =
            body && typeof body === "object"
                ? JSON.stringify(body)
                : String(body ?? "");

        throw new Error(
            `${res.status} ${res.statusText}${bodyMessage ? " - " + bodyMessage : ""
            }`
        );
    }

    if (isJson) return await res.json();
    return await res.text();
}

export async function fetchProducts(opts: FetchOpts = {}) {
    const {
        page,
        perPage,
        q,
        category,
        fetchPath = "/api/products",
        signal,
        auth = false,
    } = opts;

    const params = new URLSearchParams();
    if (page != null) params.set("page", String(page));
    if (perPage != null) params.set("perPage", String(perPage));
    if (q) params.set("q", q);
    if (category) params.set("category", category);

    const url = `${fetchPath}${params.toString() ? `?${params.toString()}` : ""}`;
    return apiFetch(url, { method: "GET", signal }, { auth });
}

export async function fetchCategories(opts?: { signal?: AbortSignal; url?: string }) {
    const url = opts?.url ?? `${API_BASE.replace(/\/+$/, "")}/api/categories`;
    const res = await fetch(url, { method: "GET", signal: opts?.signal });
    if (!res.ok) throw new Error("Failed to fetch categories");
    return res.json();
}

export async function fetchPublicProducts(opts: FetchOpts = {}) {
    try {
        return await fetchProducts({ ...opts, auth: false });
    } catch (err: any) {
        if (err?.name === "AbortError") {
            throw err;
        }
        throw err;
    }
}


export async function fetchPublicCategories(
    opts: { signal?: AbortSignal; fetchPath?: string } = {}
) {
    return fetchCategories({ signal: opts?.signal, url: opts?.fetchPath });
}

export async function fetchProductById(
    id: string,
    opts: { auth?: boolean; signal?: AbortSignal; fetchPath?: string } = {}
) {
    const { auth = false, signal, fetchPath = "/api/products" } = opts;
    const url = `${fetchPath.replace(/\/+$/g, "")}/${encodeURIComponent(id)}`;
    return apiFetch(url, { method: "GET", signal }, { auth });
}

export async function fetchProductByIdPublic(
    id: string,
    opts: { signal?: AbortSignal; fetchPath?: string } = {}
) {
    return fetchProductById(id, { ...opts, auth: false });
}

export async function fetchFeaturedTopProducts({
    limit = 5,
    signal,
}: {
    limit?: number;
    signal?: AbortSignal;
} = {}) {
    const base = import.meta.env.VITE_API_URL || "http://localhost:5000";
    const res = await fetch(
        `${base}/api/products/featured/top?limit=${limit}`,
        { signal }
    );
    if (!res.ok) throw new Error("Failed to fetch top featured products");
    return res.json();
}

export async function fetchYoutubeLinks() {
    const res = await fetch(buildUrl("/api/youtube-links"));
    if (!res.ok) throw new Error("Failed to fetch videos");
    return res.json();
}

export async function fetchActivePopup() {
    const res = await fetch(`${API_BASE}/api/userPopups`);
    if (!res.ok) throw new Error("Failed to fetch popups");
    return res.json();
}

export async function fetchUserPopups(): Promise<Popup[]> {
    const res = await fetch(`${API_BASE}/api/userPopups`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Failed to fetch popups: ${res.status} ${text}`);
    }

    return res.json();
}

export const fetchProductsFromApi = fetchPublicProducts;
export const fetchCategoriesFromApi = fetchPublicCategories;

export default {
    API_BASE,
    getToken,
    saveToken,
    clearToken,
    buildUrl,
    apiFetch,
    fetchProducts,
    fetchCategories,
    fetchPublicProducts,
    fetchPublicCategories,
    fetchProductById,
    fetchProductByIdPublic,
};
