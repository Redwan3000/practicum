import { clientFetch } from "@/lib/api"

export type UserRole = "MAIN_USER" | "SUBUSER" | "ADMIN"

export type AuthResponse = {
    token:    string
    userId:   number
    username: string
    fullName: string
    role:     UserRole
    message:  string
}

const ROLE_REDIRECT: Record<UserRole, string> = {
    MAIN_USER: "/dashboard",
    SUBUSER:   "/subuser/dashboard",
    ADMIN:     "/admin/dashboard",
}

export async function login(username: string, password: string) {
    const data = await clientFetch<AuthResponse>("/api/auth/login", {
        method: "POST",
        body:   JSON.stringify({ username, password }),
    })

    // store token
    localStorage.setItem("token", data.token)
    localStorage.setItem("user",  JSON.stringify(data))
    document.cookie = `token=${data.token}; path=/`

    return {
        ...data,
        redirect: ROLE_REDIRECT[data.role],
    }
}

export async function register(form: {
    firstName: string; lastName: string
    username:  string; email:    string
    phone:     string; dob?:     string
    gender?:   string; password: string
}) {
    return clientFetch<AuthResponse>("/api/auth/register", {
        method: "POST",
        body:   JSON.stringify(form),
    })
}

export function logout() {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
}

export function getCurrentUser(): AuthResponse | null {
    if (typeof window === "undefined") return null
    try {
        const stored = localStorage.getItem("user")
        return stored ? JSON.parse(stored) : null
    } catch { return null }
}