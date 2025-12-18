import { apiFetch, buildUrl, getToken, saveToken, clearToken } from "@/lib/api";
import { API_BASE } from "@/lib/api";

export type FetchOpts = {
    page?: number;
    perPage?: number;
    q?: string;
    category?: string;
    fetchPath?: string;
    signal?: AbortSignal;
    auth?: boolean;
};

export type PopupPayload = {
    title: string;
    message: string;
    image: string;
    startDate: string;
    endDate: string;
    isActive: boolean;
};


export async function loginAdmin(payload: {
    email: string;
    password: string;
}) {
    return apiFetch("/api/auth/admin/login", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export async function meAdmin() {
    return apiFetch("/api/auth/admin/me", { method: "GET" }, { auth: true });
}

/* ================= PRODUCTS ================= */


export async function adminFetchProducts(opts: FetchOpts = {}) {
    const {
        page,
        perPage,
        q,
        category,
        fetchPath = "/api/admin/products",
        signal,
        auth = true,
    } = opts;

    const params = new URLSearchParams();

    if (page != null) params.set("page", String(page));
    if (perPage != null) params.set("perPage", String(perPage));
    if (q) params.set("q", q);
    if (category) params.set("category", category);

    const url =
        params.toString().length > 0
            ? `${fetchPath}?${params.toString()}`
            : fetchPath;

    const response = await apiFetch(url, { method: "GET", signal }, { auth });


    return response;
}


/* ================= FETCH ONE ================= */

export async function adminFetchProductById(id: number) {
    return apiFetch(
        `/api/admin/products/${id}`,
        { method: "GET" },
        { auth: true }
    );
}

/* ================= CREATE ================= */

export async function adminCreateProduct(formData: FormData) {
    const token = getToken();
    const headers: Record<string, string> = {};

    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch("/api/admin/products", {
        method: "POST",
        body: formData,
        headers,
    });

    if (!res.ok) throw await buildError(res);
    return res.json();
}

/* ================= UPDATE ================= */

export async function adminUpdateProduct(id: number, formData: FormData) {
    const token = getToken();
    const headers: Record<string, string> = {};

    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`/api/admin/products/${id}`, {
        method: "PUT",
        body: formData,
        headers,
    });

    if (!res.ok) throw await buildError(res);
    return res.json();
}

/* ================= DELETE ================= */

export async function adminDeleteProduct(id: number) {
    const token = getToken();
    const headers: Record<string, string> = {};

    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`/api/admin/products/${id}`, {
        method: "DELETE",
        headers,
    });

    if (!res.ok) throw await buildError(res);
    return res.json();
}


/* ================= CATEGORIES (PAGINATED ✅) ================= */

export async function adminFetchCategories(opts: FetchOpts = {}) {
    const {
        page,
        perPage,
        q,
        fetchPath = "/api/admin/categories",
        signal,
        auth = true,
    } = opts;

    const params = new URLSearchParams();
    if (page != null) params.set("page", String(page));
    if (perPage != null) params.set("perPage", String(perPage));
    if (q) params.set("q", q);

    const url = `${fetchPath}${params.toString() ? `?${params}` : ""}`;

    return apiFetch(url, { method: "GET", signal }, { auth });
}

export async function adminCreateCategory(formData: FormData) {
    const token = getToken();
    const headers: Record<string, string> = {};
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(buildUrl("/api/admin/categories"), {
        method: "POST",
        body: formData,
        headers,
    });

    if (!res.ok) throw await buildError(res);
    return res.json();

}

export async function adminUpdateCategory(id: string, formData: FormData) {
    const token = getToken();
    const headers: Record<string, string> = {};
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(
        buildUrl(`/api/admin/categories/${encodeURIComponent(id)}`),
        {
            method: "PUT",
            body: formData,
            headers,
        }
    );

    if (!res.ok) throw await buildError(res);
    return res.json();
}

export async function adminDeleteCategory(id: string) {
    return apiFetch(
        `/api/admin/categories/${encodeURIComponent(id)}`,
        { method: "DELETE" },
        { auth: true }
    );
}

/* ================= ORDERS ================= */

export async function adminFetchOrders(opts: FetchOpts = {}) {
    const {
        page,
        perPage,
        q,
        fetchPath = "/api/orders",
        signal,
        auth = true,
    } = opts;

    const params = new URLSearchParams();
    if (page != null) params.set("page", String(page));
    if (perPage != null) params.set("perPage", String(perPage));
    if (q) params.set("q", q);

    const url = `${fetchPath}${params.toString() ? `?${params}` : ""}`;

    return apiFetch(url, { method: "GET", signal }, { auth });
}

export async function adminFetchOrderById(id: string) {
    return apiFetch(
        `/api/orders/${encodeURIComponent(id)}`,
        { method: "GET" },
        { auth: true }
    );
}

export async function adminUpdateOrderStatus(id: string, status: string) {
    const token = getToken();
    const headers: Record<string, string> = {
        "Content-Type": "application/json",
    };
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(
        buildUrl(`/api/orders/${encodeURIComponent(id)}`),
        {
            method: "PUT",
            headers,
            body: JSON.stringify({ status }),
        }
    );

    if (!res.ok) throw await buildError(res);
    return res.json();
}


/* ================= YOUTUBE LINKS ================= */

export async function adminFetchYoutubeLinks(opts: FetchOpts = {}) {
    const {
        fetchPath = "/api/admin/youtube-links",
        signal,
        auth = true,
    } = opts;

    return apiFetch(fetchPath, { method: "GET", signal }, { auth });
}

export async function adminCreateYoutubeLink(payload: {
    title: string;
    iframe: string;
}) {
    return apiFetch(
        "/api/admin/youtube-links",
        {
            method: "POST",
            body: JSON.stringify(payload),
        },
        { auth: true }
    );
}

export async function adminUpdateYoutubeLink(
    id: string,
    payload: {
        title: string;
        iframe: string;
    }
) {
    return apiFetch(
        `/api/admin/youtube-links/${encodeURIComponent(id)}`,
        {
            method: "PUT",
            body: JSON.stringify(payload),
        },
        { auth: true }
    );
}

export async function adminDeleteYoutubeLink(id: string) {
    return apiFetch(
        `/api/admin/youtube-links/${encodeURIComponent(id)}`,
        { method: "DELETE" },
        { auth: true }
    );
}


export const adminFetchPopups = () =>
    apiFetch(
        "/api/admin/popups",
        {
            method: "GET",
        },
        { auth: true }
    );

export const adminCreatePopup = (data: {
    title: string;
    message: string;
    imageUrl: string;
    startDate: string;
    endDate: string;
    isActive: boolean;
}) =>
    apiFetch(
        "/api/admin/popups",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        },
        { auth: true }
    );

export const adminUpdatePopup = (
    id: string,
    data: Partial<{
        title: string;
        message: string;
        imageUrl: string;
        startDate: string;
        endDate: string;
        isActive: boolean;
    }>
) =>
    apiFetch(
        `/api/admin/popups/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        },
        { auth: true }
    );

export const adminDeletePopup = (id: string) =>
    apiFetch(
        `/api/admin/popups/${id}`,
        {
            method: "DELETE",
        },
        { auth: true }
    );

export async function adminUploadPopupMedia(files: {
    mediaPrimary: File;
}) {
    const fd = new FormData();
    fd.append("mediaPrimary", files.mediaPrimary);

    const res = await fetch(`${API_BASE}/api/admin/upload/popup-media`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
        body: fd,
    });

    if (!res.ok) throw new Error("Upload failed");
    return res.json();
}

/* ================= HELPERS ================= */

async function buildError(res: Response) {
    const text = await res.text().catch(() => "");
    const error = new Error(`${res.status} ${res.statusText} ${text}`);
    // @ts-expect-error
    error.status = res.status;
    return error;
}

/* ================= EXPORTS ================= */

export { buildUrl, getToken, saveToken, clearToken, apiFetch };
