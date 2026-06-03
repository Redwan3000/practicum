// "use client"
//
// import { useState }            from "react"
// import { useRouter }           from "next/navigation"
// import { AdminUser }           from "@/lib/services/adminService"
// import { updateUserStatus }    from "@/lib/services/adminService"
// import {
//     Table, TableBody, TableCell,
//     TableHead, TableHeader, TableRow,
// } from "@/components/ui/table"
// import {
//     Sheet, SheetContent, SheetHeader,
//     SheetTitle, SheetDescription,
// } from "@/components/ui/sheet"
//
// const statusBadge: Record<string, string> = {
//     MAIN_USER: "bg-green-100 text-green-800",
//     SUBUSER:   "bg-blue-100  text-blue-800",
//     ADMIN:     "bg-red-100   text-red-700",
// }
//
// function DetailRow({ label, value }: { label: string; value: string }) {
//     return (
//         <div className="flex justify-between border-b pb-2">
//             <span className="text-sm font-semibold text-muted-foreground">{label}</span>
//             <span className="text-sm">{value}</span>
//         </div>
//     )
// }
//
// function getInitials(fullName: string) {
//     if (!fullName) return "??"
//     return fullName
//         .split(" ")
//         .filter(Boolean)
//         .map(n => n[0])
//         .join("")
//         .toUpperCase()
//         .slice(0, 2)
// }
//
// export default function AdminUsersTable({
//                                             users: initialUsers,
//                                         }: {
//     users: AdminUser[]
// }) {
//     const [users,    setUsers]    = useState<AdminUser[]>(initialUsers)
//     const [selected, setSelected] = useState<AdminUser | null>(null)
//     const [loading,  setLoading]  = useState(false)
//     const router = useRouter()
//
//     async function changeStatus(id: number, status: string) {
//         setLoading(true)
//         try {
//             const updated = await updateUserStatus(id, status)
//             setUsers(prev =>
//                 prev.map(u => u.id === id
//                     ? { ...u, active: updated.active }
//                     : u))
//             setSelected(prev =>
//                 prev?.id === id
//                     ? { ...prev, active: updated.active }
//                     : prev)
//             router.refresh()
//         } catch (err: any) {
//             alert(err.message || "Failed to update user status")
//         } finally {
//             setLoading(false)
//         }
//     }
//
//     return (
//         <>
//             <Table>
//                 <TableHeader>
//                     <TableRow className="bg-gray-50">
//                         <TableHead className="text-center font-semibold">ID</TableHead>
//                         <TableHead className="font-semibold">Name</TableHead>
//                         <TableHead className="font-semibold">Username</TableHead>
//                         <TableHead className="font-semibold">Email</TableHead>
//                         <TableHead className="text-center font-semibold">Accounts</TableHead>
//                         <TableHead className="text-right font-semibold">Total Spent</TableHead>
//                         <TableHead className="text-center font-semibold">Role</TableHead>
//                         <TableHead className="text-center font-semibold">Status</TableHead>
//                         <TableHead className="text-center font-semibold">Actions</TableHead>
//                     </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                     {users.length === 0 ? (
//                         <TableRow>
//                             <TableCell colSpan={9}
//                                        className="text-center py-12 text-muted-foreground">
//                                 No users found
//                             </TableCell>
//                         </TableRow>
//                     ) : (
//                         users.map((user) => (
//                             <TableRow key={user.id}>
//                                 <TableCell className="text-center text-xs text-gray-400 font-mono">
//                                     #{user.id}
//                                 </TableCell>
//                                 <TableCell>
//                                     <div className="flex items-center gap-2">
//                                         <div className="w-7 h-7 rounded-full bg-[#1a1a2e] flex items-center justify-center text-[10px] font-bold text-white shrink-0">
//                                             {getInitials(user.fullName)}
//                                         </div>
//                                         <span className="text-sm font-medium truncate max-w-[120px]">
//                                             {user.fullName || "—"}
//                                         </span>
//                                     </div>
//                                 </TableCell>
//                                 <TableCell className="text-sm text-gray-500">
//                                     {user.username}
//                                 </TableCell>
//                                 <TableCell className="text-sm text-gray-500 truncate max-w-[150px]">
//                                     {user.email}
//                                 </TableCell>
//                                 <TableCell className="text-center text-sm">
//                                     {user.accountCount}
//                                 </TableCell>
//                                 <TableCell className="text-right text-sm font-semibold text-red-700">
//                                     ৳ {Number(user.totalSpent || 0).toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusBadge[user.role] ?? "bg-gray-100 text-gray-600"}`}>
//                                         {user.role}
//                                     </span>
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-700"}`}>
//                                         {user.active ? "ACTIVE" : "INACTIVE"}
//                                     </span>
//                                 </TableCell>
//                                 <TableCell className="text-center">
//                                     <button
//                                         onClick={() => setSelected(user)}
//                                         className="bg-[#1a1a2e] text-white text-[11px] px-3 py-1 rounded-lg hover:opacity-80">
//                                         Manage
//                                     </button>
//                                 </TableCell>
//                             </TableRow>
//                         ))
//                     )}
//                 </TableBody>
//             </Table>
//
//             <Sheet open={selected !== null}
//                    onOpenChange={(open) => { if (!open) setSelected(null) }}>
//                 <SheetContent>
//                     <SheetHeader>
//                         <SheetTitle>Manage User</SheetTitle>
//                         <SheetDescription>
//                             View and control this user account
//                         </SheetDescription>
//                     </SheetHeader>
//                     {selected && (
//                         <div className="mt-6 flex flex-col gap-4 px-4">
//                             <div className="bg-[#1a1a2e] rounded-xl p-4 flex items-center gap-3">
//                                 <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-lg font-bold text-white">
//                                     {getInitials(selected.fullName)}
//                                 </div>
//                                 <div>
//                                     <p className="text-white font-bold">
//                                         {selected.fullName || "—"}
//                                     </p>
//                                     <p className="text-white/50 text-xs">
//                                         @{selected.username}
//                                     </p>
//                                     <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium mt-1 inline-block ${selected.active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-700"}`}>
//                                         {selected.active ? "ACTIVE" : "INACTIVE"}
//                                     </span>
//                                 </div>
//                             </div>
//
//                             <DetailRow label="User ID"      value={`#${selected.id}`} />
//                             <DetailRow label="Email"        value={selected.email || "—"} />
//                             <DetailRow label="Phone"        value={selected.phone || "—"} />
//                             <DetailRow label="Role"         value={selected.role} />
//                             <DetailRow label="Accounts"     value={String(selected.accountCount)} />
//                             <DetailRow label="Total Spent"  value={`৳ ${Number(selected.totalSpent || 0).toLocaleString()}`} />
//                             <DetailRow label="Member Since" value={selected.createdAt ? new Date(selected.createdAt).toLocaleDateString() : "—"} />
//
//                             <div className="flex flex-col gap-2 mt-2">
//                                 <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
//                                     Admin Actions
//                                 </p>
//                                 <button
//                                     disabled={loading || selected.active}
//                                     onClick={() => changeStatus(selected.id, "ACTIVE")}
//                                     className="w-full py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed">
//                                     Activate User
//                                 </button>
//                                 <button
//                                     disabled={loading || !selected.active}
//                                     onClick={() => changeStatus(selected.id, "INACTIVE")}
//                                     className="w-full py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed">
//                                     Deactivate User
//                                 </button>
//                             </div>
//                         </div>
//                     )}
//                 </SheetContent>
//             </Sheet>
//         </>
//     )
// }

"use client"

import { useState, useEffect }  from "react"
import { useRouter }            from "next/navigation"
import { AdminUser }            from "@/lib/services/adminService"
import { updateUserStatus }     from "@/lib/services/adminService"
import {
    Table, TableBody, TableCell,
    TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import {
    Sheet, SheetContent, SheetHeader,
    SheetTitle, SheetDescription,
} from "@/components/ui/sheet"

function DetailRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between border-b pb-2">
            <span className="text-sm font-semibold text-muted-foreground">{label}</span>
            <span className="text-sm">{value}</span>
        </div>
    )
}

function getInitials(fullName: string) {
    if (!fullName) return "??"
    return fullName
        .split(" ")
        .filter(Boolean)
        .map(n => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
}

const roleBadge: Record<string, string> = {
    MAIN_USER: "bg-green-100 text-green-800",
    SUBUSER:   "bg-blue-100  text-blue-800",
    ADMIN:     "bg-red-100   text-red-700",
}

export default function AdminUsersTable({
                                            users: initialUsers,
                                        }: {
    users: AdminUser[]
}) {
    const [users,    setUsers]    = useState<AdminUser[]>(initialUsers)
    const [selected, setSelected] = useState<AdminUser | null>(null)
    const [loading,  setLoading]  = useState(false)
    const router = useRouter()

    // ← KEY FIX: sync local state when server passes new filtered data
    useEffect(() => {
        setUsers(initialUsers)
    }, [initialUsers])

    async function changeStatus(id: number, active: boolean) {
        setLoading(true)
        try {
            const updated = await updateUserStatus(
                id, active ? "ACTIVE" : "INACTIVE"
            )
            setUsers(prev =>
                prev.map(u => u.id === id
                    ? { ...u, active: updated.active }
                    : u))
            setSelected(prev =>
                prev?.id === id
                    ? { ...prev, active: updated.active }
                    : prev)
            router.refresh()
        } catch (err: any) {
            alert(err.message || "Failed to update user status")
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <Table>
                <TableHeader>
                    <TableRow className="bg-gray-50">
                        <TableHead className="text-center font-semibold">ID</TableHead>
                        <TableHead className="font-semibold">Name</TableHead>
                        <TableHead className="font-semibold">Username</TableHead>
                        <TableHead className="font-semibold">Email</TableHead>
                        <TableHead className="text-center font-semibold">Accounts</TableHead>
                        <TableHead className="text-right font-semibold">Total Spent</TableHead>
                        <TableHead className="text-center font-semibold">Role</TableHead>
                        <TableHead className="text-center font-semibold">Status</TableHead>
                        <TableHead className="text-center font-semibold">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={9}
                                       className="text-center py-12 text-muted-foreground">
                                No users found
                            </TableCell>
                        </TableRow>
                    ) : (
                        users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell className="text-center text-xs text-gray-400 font-mono">
                                    #{user.id}
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <div className="w-7 h-7 rounded-full bg-[#1a1a2e] flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                                            {getInitials(user.fullName)}
                                        </div>
                                        <span className="text-sm font-medium truncate max-w-[120px]">
                                            {user.fullName || "—"}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-sm text-gray-500">
                                    {user.username}
                                </TableCell>
                                <TableCell className="text-sm text-gray-500 truncate max-w-[140px]">
                                    {user.email}
                                </TableCell>
                                <TableCell className="text-center text-sm">
                                    {user.accountCount}
                                </TableCell>
                                <TableCell className="text-right text-sm font-semibold text-red-700">
                                    ৳ {Number(user.totalSpent || 0).toLocaleString()}
                                </TableCell>
                                <TableCell className="text-center">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${roleBadge[user.role] ?? "bg-gray-100 text-gray-600"}`}>
                                        {user.role}
                                    </span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-700"}`}>
                                        {user.active ? "ACTIVE" : "INACTIVE"}
                                    </span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <button
                                        onClick={() => setSelected(user)}
                                        className="bg-[#1a1a2e] text-white text-[11px] px-3 py-1 rounded-lg hover:opacity-80">
                                        Manage
                                    </button>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            <Sheet open={selected !== null}
                   onOpenChange={(open) => { if (!open) setSelected(null) }}>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle>Manage User</SheetTitle>
                        <SheetDescription>View and control this user account</SheetDescription>
                    </SheetHeader>
                    {selected && (
                        <div className="mt-6 flex flex-col gap-4 px-4">
                            <div className="bg-[#1a1a2e] rounded-xl p-4 flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-lg font-bold text-white">
                                    {getInitials(selected.fullName)}
                                </div>
                                <div>
                                    <p className="text-white font-bold">
                                        {selected.fullName || "—"}
                                    </p>
                                    <p className="text-white/50 text-xs">
                                        @{selected.username}
                                    </p>
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium mt-1 inline-block ${selected.active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-700"}`}>
                                        {selected.active ? "ACTIVE" : "INACTIVE"}
                                    </span>
                                </div>
                            </div>

                            <DetailRow label="User ID"      value={`#${selected.id}`} />
                            <DetailRow label="Email"        value={selected.email || "—"} />
                            <DetailRow label="Phone"        value={selected.phone || "—"} />
                            <DetailRow label="Role"         value={selected.role} />
                            <DetailRow label="Accounts"     value={String(selected.accountCount)} />
                            <DetailRow label="Total Spent"  value={`৳ ${Number(selected.totalSpent || 0).toLocaleString()}`} />
                            <DetailRow label="Member Since" value={selected.createdAt
                                ? new Date(selected.createdAt).toLocaleDateString()
                                : "—"} />

                            <div className="flex flex-col gap-2 mt-2">
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                    Admin Actions
                                </p>
                                <button
                                    disabled={loading || selected.active}
                                    onClick={() => changeStatus(selected.id, true)}
                                    className="w-full py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed">
                                    Activate User
                                </button>
                                <button
                                    disabled={loading || !selected.active}
                                    onClick={() => changeStatus(selected.id, false)}
                                    className="w-full py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed">
                                    Deactivate User
                                </button>
                            </div>
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </>
    )
}