import { SubUser } from "@/types/subuser"

export const Dummy_SubUsers: SubUser[] = [
    {
        id: 1, parentUserId: 2001, name: "Sumaiya Khanam",
        email: "sumaiya@gmail.com", phone: "01711111111",
        relation: "Spouse", status: "ACTIVE",
        totalSpent: 4200, spendingLimit: 10000,
        assignedAccountIds: [1001, 1002],
        createdAt: "2025-01-10",
    },
    {
        id: 2, parentUserId: 2001, name: "Rahim Hossain",
        email: "rahim@gmail.com", phone: "01722222222",
        relation: "Child", status: "ACTIVE",
        totalSpent: 2800, spendingLimit: 5000,
        assignedAccountIds: [1001],
        createdAt: "2025-01-15",
    },
    {
        id: 3, parentUserId: 2001, name: "Nadia Jahan",
        email: "nadia@gmail.com", phone: "01733333333",
        relation: "Child", status: "RESTRICTED",
        totalSpent: 1350, spendingLimit: 3000,
        assignedAccountIds: [1002],
        createdAt: "2025-02-01",
    },
    {
        id: 4, parentUserId: 2001, name: "Tariq Karim",
        email: "tariq@gmail.com", phone: "01744444444",
        relation: "Parent", status: "ACTIVE",
        totalSpent: 3100, spendingLimit: null,
        assignedAccountIds: [1001, 1002, 1003],
        createdAt: "2025-02-14",
    },
    {
        id: 5, parentUserId: 2001, name: "Mina Akter",
        email: "mina@gmail.com", phone: "01755555555",
        relation: "Sibling", status: "FROZEN",
        totalSpent: 900, spendingLimit: 2000,
        assignedAccountIds: [],
        createdAt: "2025-03-05",
    },
]