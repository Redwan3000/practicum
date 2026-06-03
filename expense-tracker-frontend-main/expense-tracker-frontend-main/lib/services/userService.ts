import { clientFetch } from "@/lib/api"

export type UserProfile = {
    id:        number
    username:  string
    firstName: string
    lastName:  string
    email:     string
    phone:     string
    role:      string
}

export async function getProfile(): Promise<UserProfile> {
    return clientFetch<UserProfile>("/api/user/profile")
}

export async function updateProfile(data: {
    firstName?: string
    lastName?:  string
    email?:     string
    phone?:     string
}): Promise<UserProfile> {
    return clientFetch<UserProfile>("/api/user/profile", {
        method: "PUT",
        body:   JSON.stringify(data),
    })
}

export async function changePassword(data: {
    currentPassword: string
    newPassword:     string
}): Promise<void> {
    return clientFetch<void>("/api/user/password", {
        method: "PUT",
        body:   JSON.stringify(data),
    })
}