// import { serverFetch, clientFetch } from "@/lib/api"
//
// export type SubUser = {
//     id:                 number
//     parentUserId:       number
//     name:               string
//     email:              string
//     phone:              string
//     relation:           string
//     spendingLimit:      number | null
//     totalSpent:         number
//     assignedAccountIds: number[]
//     status:             string
//     createdAt:          string
// }
//
// export async function getSubUsers(): Promise<SubUser[]> {
//     return serverFetch<SubUser[]>("/api/subusers")
// }
//
// export async function createSubUser(data: {
//     name:             string
//     email:            string
//     phone:            string
//     relation:         string
//     username?:        string
//     password?:        string
//     spendingLimit?:   number
//     assignedAccountIds?: number[]
// }): Promise<SubUser> {
//     return clientFetch<SubUser>("/api/subusers", {
//         method: "POST",
//         body:   JSON.stringify(data),
//     })
// }
//
// export async function updateSpendingLimit(
//     id: number, spendingLimit: number | null
// ): Promise<SubUser> {
//     return clientFetch<SubUser>(`/api/subusers/${id}/limit`, {
//         method: "PATCH",
//         body:   JSON.stringify({ spendingLimit }),
//     })
// }
//
// export async function updateSubUserStatus(
//     id: number, status: string
// ): Promise<SubUser> {
//     return clientFetch<SubUser>(`/api/subusers/${id}/status`, {
//         method: "PATCH",
//         body:   JSON.stringify({ status }),
//     })
// }
//
// export async function assignAccounts(
//     id: number, accountIds: number[]
// ): Promise<SubUser> {
//     return clientFetch<SubUser>(`/api/subusers/${id}/accounts`, {
//         method: "PATCH",
//         body:   JSON.stringify({ accountIds }),
//     })
// }
//
// export async function deleteSubUser(id: number): Promise<void> {
//     return clientFetch<void>(`/api/subusers/${id}`, { method: "DELETE" })
// }
//
//
// export async function updateSubUser(id: number, data: {
//     name:     string
//     email:    string
//     phone:    string
//     relation: string
// }): Promise<SubUser> {
//     return clientFetch<SubUser>(`/api/subusers/${id}`, {
//         method: "PUT",
//         body:   JSON.stringify(data),
//     })
// }
import { serverFetch, clientFetch } from "@/lib/api"

export type SubUser = {
    id:                 number
    parentUserId:       number
    linkedUserId?:      number
    linkedUsername?:    string
    name:               string
    email:              string
    phone:              string
    relation:           string
    spendingLimit:      number | null
    totalSpent:         number
    assignedAccountIds: number[]
    status:             string
    createdAt:          string
}

export async function getSubUsers(): Promise<SubUser[]> {
    return serverFetch<SubUser[]>("/api/subusers")
}

export async function createSubUser(data: {
    name:               string
    email:              string
    phone:              string
    relation:           string
    username?:          string
    password?:          string
    spendingLimit?:     number
    assignedAccountIds?: number[]
}): Promise<SubUser> {
    return clientFetch<SubUser>("/api/subusers", {
        method: "POST",
        body:   JSON.stringify(data),
    })
}

// ← new function
export async function updateSubUser(
    id: number,
    data: {
        name:     string
        email:    string
        phone:    string
        relation: string
    }
): Promise<SubUser> {
    return clientFetch<SubUser>(`/api/subusers/${id}`, {
        method: "PUT",
        body:   JSON.stringify(data),
    })
}

export async function updateSpendingLimit(
    id: number,
    spendingLimit: number | null
): Promise<SubUser> {
    return clientFetch<SubUser>(`/api/subusers/${id}/limit`, {
        method: "PATCH",
        body:   JSON.stringify({ spendingLimit }),
    })
}

export async function updateSubUserStatus(
    id: number,
    status: string
): Promise<SubUser> {
    return clientFetch<SubUser>(`/api/subusers/${id}/status`, {
        method: "PATCH",
        body:   JSON.stringify({ status }),
    })
}

export async function assignAccounts(
    id: number,
    accountIds: number[]
): Promise<SubUser> {
    return clientFetch<SubUser>(`/api/subusers/${id}/accounts`, {
        method: "PATCH",
        body:   JSON.stringify({ accountIds }),
    })
}

export async function deleteSubUser(id: number): Promise<void> {
    return clientFetch<void>(`/api/subusers/${id}`, {
        method: "DELETE",
    })
}