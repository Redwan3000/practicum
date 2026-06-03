export const dynamic = "force-dynamic"

import { getAllUsers }  from "@/lib/services/adminService"
import { Searchbar }   from "@/components/Searchbar"
import AdminUsersTable from "./AdminUsersTable"

export default async function AdminUsers({
                                             searchParams,
                                         }: {
    searchParams: Promise<{ keyword?: string }>
}) {
    const params  = await searchParams
    const keyword = params.keyword ?? ""

    const users = await getAllUsers(keyword || undefined)

    return (
        <main className="h-full flex flex-col w-full gap-3">

            <div className="min-w-full bg-[#1a1a2e] rounded-3xl px-6 py-3 flex justify-start">
                <Searchbar />
            </div>

            <div className="grid grid-cols-3 gap-3">
                {[
                    { label: "Total users",    value: users.length.toString()                                          },
                    { label: "Active users",   value: users.filter(u => u.active).length.toString()                    },
                    { label: "Inactive users", value: users.filter(u => !u.active).length.toString()                   },
                ].map(m => (
                    <div key={m.label} className="bg-[#1a1a2e] rounded-xl px-5 py-3">
                        <p className="text-[10px] text-white/40 uppercase tracking-wide">{m.label}</p>
                        <p className="text-lg font-semibold text-white">{m.value}</p>
                    </div>
                ))}
            </div>

            <div className="flex-1 w-full p-5 border border-gray-100 bg-white rounded-xl shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-gray-400">
                        {users.length} user{users.length !== 1 ? "s" : ""} found
                    </p>
                </div>
                <AdminUsersTable users={users} />
            </div>

        </main>
    )
}