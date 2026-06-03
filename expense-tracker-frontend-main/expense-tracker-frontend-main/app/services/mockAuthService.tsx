export type UserRole = "MAIN_USER" | "SUBUSER" | "ADMIN"

export type MockUser = {
    id:       number
    username: string
    name:     string
    role:     UserRole
}

const MOCK_USERS: (MockUser & { password: string })[] = [
    { id: 2001, username: "john_doe",  password: "password123", name: "Karim Hossain", role: "MAIN_USER" },
    { id: 1,    username: "sumaiya",   password: "member123",   name: "Sumaiya Khanam",role: "SUBUSER"   },
    { id: 0,    username: "admin",     password: "admin123",    name: "Admin",          role: "ADMIN"     },
]

const ROLE_REDIRECT: Record<UserRole, string> = {
    MAIN_USER: "/dashboard",
    SUBUSER:   "/subuser/dashboard",
    ADMIN:     "/admin/dashboard",
}

export async function mockLogin({ username, password }: { username: string; password: string }) {
    await new Promise(r => setTimeout(r, 600))

    const user = MOCK_USERS.find(u => u.username === username && u.password === password)

    if (!user) {
        return { success: false, message: "Invalid username or password" }
    }

    const { password: _, ...safeUser } = user
    const token = btoa(`${user.id}:${user.role}:${Date.now()}`)

    return {
        success:  true,
        token,
        user:     safeUser,
        redirect: ROLE_REDIRECT[user.role],
    }
}

export async function mockRegister(form: {
    firstName: string; lastName: string; email: string
    phone: string; username: string; dob: string
    gender: string; password: string; confirmPassword: string
}) {
    await new Promise(r => setTimeout(r, 800))

    if (form.password !== form.confirmPassword) {
        return { success: false, message: "Passwords do not match" }
    }
    if (form.password.length < 6) {
        return { success: false, message: "Password must be at least 6 characters" }
    }

    return { success: true, message: "Account created successfully!" }
}

export function getCurrentUser(): MockUser | null {
    if (typeof window === "undefined") return null
    try {
        const stored = localStorage.getItem("user")
        return stored ? JSON.parse(stored) : null
    } catch {
        return null
    }
}

export function logout() {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
}
