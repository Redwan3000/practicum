export type SubUserStatus = "ACTIVE" | "RESTRICTED" | "FROZEN"

export type SubUser = {
    id:                 number
    parentUserId:       number
    name:               string
    email:              string
    phone:              string
    relation:           string
    status:             SubUserStatus
    totalSpent:         number
    spendingLimit:      number | null    // null = no limit
    assignedAccountIds: number[]         // account ids assigned by main user
    createdAt:          string
}