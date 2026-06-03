
"use client"

import { useState, useEffect }       from "react"
import { useRouter }                 from "next/navigation"
import { Account }                   from "@/lib/services/accountService"
import { updateAdminAccountStatus }  from "@/lib/services/adminService"
import {
    Table, TableBody, TableCell,
    TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import {
    Sheet, SheetContent, SheetHeader,
    SheetTitle, SheetDescription,
} from "@/components/ui/sheet"

const statusBadge: Record<string, string> = {
    ACTIVE:    "bg-green-100  text-green-800",
    INACTIVE:  "bg-gray-100   text-gray-600",
    SUSPENDED: "bg-red-100    text-red-700",
    PENDING:   "bg-yellow-100 text-yellow-800",
}

const methodBadge: Record<string, string> = {
    Bank: "bg-green-100 text-green-800",
    MFS:  "bg-blue-100  text-blue-800",
    Cash: "bg-amber-100 text-amber-800",
}

function DetailRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between border-b pb-2">
            <span className="text-sm font-semibold text-muted-foreground">{label}</span>
            <span className="text-sm">{value}</span>
        </div>
    )
}

export default function AdminAccountsTable({
                                               accounts: initialAccounts,
                                           }: {
    accounts: Account[]
}) {
    const [accounts, setAccounts] = useState<Account[]>(initialAccounts)
    const [selected, setSelected] = useState<Account | null>(null)
    const [loading,  setLoading]  = useState(false)
    const router = useRouter()

    // ← KEY FIX: sync local state when server passes new filtered data
    useEffect(() => {
        setAccounts(initialAccounts)
    }, [initialAccounts])

    async function changeStatus(id: number, status: string) {
        setLoading(true)
        try {
            const updated = await updateAdminAccountStatus(id, status)
            setAccounts(prev =>
                prev.map(a => a.id === id
                    ? { ...a, status: updated.status }
                    : a))
            setSelected(prev =>
                prev?.id === id
                    ? { ...prev, status: updated.status }
                    : prev)
            router.refresh()
        } catch (err: any) {
            alert(err.message || "Failed to update account status")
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
                        <TableHead className="font-semibold">Holder</TableHead>
                        <TableHead className="font-semibold">Provider</TableHead>
                        <TableHead className="text-center font-semibold">Method</TableHead>
                        <TableHead className="font-semibold">Account No.</TableHead>
                        <TableHead className="text-right font-semibold">Balance</TableHead>
                        <TableHead className="text-center font-semibold">Status</TableHead>
                        <TableHead className="text-center font-semibold">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {accounts.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={8}
                                       className="text-center py-12 text-muted-foreground">
                                No accounts found
                            </TableCell>
                        </TableRow>
                    ) : (
                        accounts.map((acc) => (
                            <TableRow key={acc.id}>
                                <TableCell className="text-center text-xs text-gray-400 font-mono">
                                    #{acc.id}
                                </TableCell>
                                <TableCell className="text-sm font-medium">
                                    {acc.accountHolder || "—"}
                                </TableCell>
                                <TableCell className="text-sm font-semibold">
                                    {acc.providerName}
                                </TableCell>
                                <TableCell className="text-center">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${methodBadge[acc.paymentMethod] ?? "bg-gray-100 text-gray-700"}`}>
                                        {acc.paymentMethod}
                                    </span>
                                </TableCell>
                                <TableCell className="font-mono text-sm text-gray-500">
                                    {acc.accountNumber}
                                </TableCell>
                                <TableCell className="text-right font-semibold">
                                    ৳ {Number(acc.currentBalance).toLocaleString()}
                                </TableCell>
                                <TableCell className="text-center">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusBadge[acc.status] ?? "bg-gray-100 text-gray-600"}`}>
                                        {acc.status}
                                    </span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <button
                                        onClick={() => setSelected(acc)}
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
                        <SheetTitle>Manage Account</SheetTitle>
                        <SheetDescription>View and control this account</SheetDescription>
                    </SheetHeader>
                    {selected && (
                        <div className="mt-6 flex flex-col gap-4 px-4">
                            <div className="bg-[#1a1a2e] rounded-xl p-4">
                                <p className="text-white font-bold">{selected.providerName}</p>
                                <p className="text-white/50 text-xs">
                                    {selected.paymentMethod} · {selected.accountNumber}
                                </p>
                                <p className="text-white font-semibold mt-1">
                                    ৳ {Number(selected.currentBalance).toLocaleString()}
                                </p>
                            </div>

                            <DetailRow label="Account ID"  value={`#${selected.id}`} />
                            <DetailRow label="Holder"      value={selected.accountHolder || "—"} />
                            <DetailRow label="User ID"     value={`#${selected.userId}`} />
                            <DetailRow label="Type"        value={selected.accountType || "—"} />
                            <DetailRow label="Currency"    value={selected.currency || "BDT"} />
                            <DetailRow label="Status"      value={selected.status} />
                            <DetailRow label="Created"     value={selected.createdAt || "—"} />

                            <div className="flex flex-col gap-2 mt-2">
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                    Admin Actions
                                </p>
                                <button
                                    disabled={loading || selected.status === "ACTIVE"}
                                    onClick={() => changeStatus(selected.id, "ACTIVE")}
                                    className="w-full py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed">
                                    Activate Account
                                </button>
                                <button
                                    disabled={loading || selected.status === "SUSPENDED"}
                                    onClick={() => changeStatus(selected.id, "SUSPENDED")}
                                    className="w-full py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed">
                                    Suspend Account
                                </button>
                                <button
                                    disabled={loading || selected.status === "INACTIVE"}
                                    onClick={() => changeStatus(selected.id, "INACTIVE")}
                                    className="w-full py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed">
                                    Deactivate Account
                                </button>
                            </div>
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </>
    )
}