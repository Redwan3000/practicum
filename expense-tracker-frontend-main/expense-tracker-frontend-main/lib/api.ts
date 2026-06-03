import { redirect } from "next/navigation"

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

export class ApiError extends Error {
    constructor(public message: string, public status: number) {
        super(message)
    }
}

// ── Server component fetch (reads token from cookies) ────────────
export async function serverFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const { cookies } = await import("next/headers")
    const token = (await cookies()).get("token")?.value

    // no token at all — redirect to login immediately
    if (!token) {
        redirect("/login")
    }

    const res = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
            ...options.headers,
        },
        cache: "no-store",
    })

    // session expired or invalid — redirect to login
    if (res.status === 401) {
        redirect("/login")
    }

    // forbidden — wrong role for this resource
    if (res.status === 403) {
        const err = await res.json().catch(() => ({
            message: "You do not have permission to access this resource",
        }))
        throw new ApiError(err.message || "Forbidden", 403)
    }

    if (!res.ok) {
        const err = await res.json().catch(() => ({
            message: "Request failed",
        }))
        throw new ApiError(err.message || "Request failed", res.status)
    }

    // handle empty responses (e.g. 204 No Content)
    const text = await res.text()
    if (!text) return undefined as T
    return JSON.parse(text)
}

// ── Client component fetch (reads token from localStorage) ───────
export async function clientFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = typeof window !== "undefined"
        ? localStorage.getItem("token")
        : null

    const res = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        },
    })

    // session expired — clear and redirect
    if (res.status === 401) {
        if (typeof window !== "undefined") {
            localStorage.removeItem("token")
            localStorage.removeItem("user")
            document.cookie =
                "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
            window.location.href = "/login"
        }
        throw new ApiError("Session expired. Please log in again.", 401)
    }

    if (!res.ok) {
        const err = await res.json().catch(() => ({
            message: "Request failed",
        }))
        throw new ApiError(err.message || "Request failed", res.status)
    }

    // handle empty responses (204 No Content)
    const text = await res.text()
    if (!text) return undefined as T
    return JSON.parse(text)
}