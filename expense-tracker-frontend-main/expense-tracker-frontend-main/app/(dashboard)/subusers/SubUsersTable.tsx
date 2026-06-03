"use client"

import { useState, useEffect }    from "react"
import { useRouter }              from "next/navigation"
import { SubUser }                from "@/lib/services/subUserService"
import {
    deleteSubUser,
    updateSpendingLimit,
    updateSubUserStatus,
    updateSubUser,
} from "@/lib/services/subUserService"
import {
    Table, TableBody, TableCell,
    TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import {
    Sheet, SheetContent, SheetHeader,
    SheetTitle, SheetDescription,
} from "@/components/ui/sheet"

const statusStyle: Record<string, string> = {
    ACTIVE:    "bg-green-100  text-green-800",
    INACTIVE:  "bg-gray-100   text-gray-600",
    SUSPENDED: "bg-red-100    text-red-700",
}

const avatarColors = [
    "bg-lime-200   text-lime-900",
    "bg-blue-200   text-blue-900",
    "bg-pink-200   text-pink-900",
    "bg-amber-200  text-amber-900",
    "bg-teal-200   text-teal-900",
    "bg-purple-200 text-purple-900",
]

const RELATIONS = ["Spouse", "Child", "Parent", "Sibling", "Other"]

const inputClass =
    "w-full border border-gray-300 rounded-md px-3 py-2 text-sm " +
    "focus:outline-none focus:ring-2 focus:ring-[#33450E] bg-white"

type EditForm = {
    name:     string
    email:    string
    phone:    string
    relation: string
}

function initials(name: string) {
    return name
        .split(" ")
        .map(n => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
}

function DetailRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between border-b pb-2">
            <span className="text-sm font-semibold text-muted-foreground">
                {label}
            </span>
            <span className="text-sm">{value}</span>
        </div>
    )
}

export default function SubUsersTable({
                                          subUsers: initialSubUsers,
                                      }: {
    subUsers: SubUser[]
}) {
    const [subUsers,     setSubUsers]     = useState<SubUser[]>(initialSubUsers)
    const [selected,     setSelected]     = useState<SubUser | null>(null)
    const [editingLimit, setEditingLimit] = useState(false)
    const [limitValue,   setLimitValue]   = useState("")
    const [isEditing,    setIsEditing]    = useState(false)
    const [isSaving,     setIsSaving]     = useState(false)
    const [loading,      setLoading]      = useState(false)
    const [editForm,     setEditForm]     = useState<EditForm>({
        name: "", email: "", phone: "", relation: "",
    })
    const router = useRouter()

    // ← KEY FIX: sync local state when server passes new data
    // (fires after AddSubUserDialog calls router.refresh())
    useEffect(() => {
        setSubUsers(initialSubUsers)
    }, [initialSubUsers])

    async function handleDelete(id: number) {
        if (!window.confirm("Delete this family member?")) return
        setLoading(true)
        try {
            await deleteSubUser(id)
            setSubUsers(prev => prev.filter(u => u.id !== id))
            setSelected(null)
            router.refresh()
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Failed to delete member"
            alert(msg)
        } finally {
            setLoading(false)
        }
    }

    async function saveLimit(id: number) {
        setLoading(true)
        try {
            const newLimit = limitValue ? Number(limitValue) : null
            await updateSpendingLimit(id, newLimit)
            setSubUsers(prev =>
                prev.map(u => u.id === id
                    ? { ...u, spendingLimit: newLimit }
                    : u))
            setSelected(prev =>
                prev?.id === id
                    ? { ...prev, spendingLimit: newLimit }
                    : prev)
            setEditingLimit(false)
            setLimitValue("")
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Failed to update limit"
            alert(msg)
        } finally {
            setLoading(false)
        }
    }

    async function handleUpdate() {
        if (!selected) return
        if (!editForm.name) { alert("Name is required"); return }
        setIsSaving(true)
        try {
            const updated = await updateSubUser(selected.id, editForm)
            setSubUsers(prev =>
                prev.map(u => u.id === selected.id ? updated : u))
            setSelected(updated)
            setIsEditing(false)
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Failed to update member"
            alert(msg)
        } finally {
            setIsSaving(false)
        }
    }

    async function handleStatusChange(id: number, status: string) {
        try {
            await updateSubUserStatus(id, status)
            setSubUsers(prev =>
                prev.map(u => u.id === id ? { ...u, status } : u))
            setSelected(prev =>
                prev?.id === id ? { ...prev, status } : prev)
        } catch (err) {
            const msg = err instanceof Error ? err.message : "Failed to update status"
            alert(msg)
        }
    }

    function openDetails(u: SubUser) {
        setSelected(u)
        setIsEditing(false)
        setEditingLimit(false)
        setLimitValue("")
    }

    function startEditing() {
        if (!selected) return
        setEditForm({
            name:     selected.name,
            email:    selected.email    || "",
            phone:    selected.phone    || "",
            relation: selected.relation || "Other",
        })
        setIsEditing(true)
    }

    return (
        <>
            <Table>
                <TableHeader>
                    <TableRow className="bg-[#F2F2F2] font-extrabold">
                        <TableHead className="text-center">Member</TableHead>
                        <TableHead className="text-center">Email</TableHead>
                        <TableHead className="text-center">Phone</TableHead>
                        <TableHead className="text-center">Relation</TableHead>
                        <TableHead className="text-center">Total Spent</TableHead>
                        <TableHead className="text-center">Limit</TableHead>
                        <TableHead className="text-center">Status</TableHead>
                        <TableHead className="text-center">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {subUsers.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={8}
                                       className="text-center py-10 text-muted-foreground">
                                No family members found
                            </TableCell>
                        </TableRow>
                    ) : (
                        subUsers.map((u, i) => (
                            <TableRow key={u.id}>
                                <TableCell>
                                    <div className="flex items-center gap-2 justify-center">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${avatarColors[i % avatarColors.length]}`}>
                                            {initials(u.name)}
                                        </div>
                                        <span className="text-sm font-medium">
                                            {u.name}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-center text-sm">
                                    {u.email || "—"}
                                </TableCell>
                                <TableCell className="text-center text-sm">
                                    {u.phone || "—"}
                                </TableCell>
                                <TableCell className="text-center text-sm">
                                    {u.relation || "—"}
                                </TableCell>
                                <TableCell className="text-center text-sm font-medium">
                                    ৳ {Number(u.totalSpent || 0).toLocaleString()}
                                </TableCell>
                                <TableCell className="text-center text-sm">
                                    {u.spendingLimit
                                        ? `৳ ${Number(u.spendingLimit).toLocaleString()}`
                                        : <span className="text-gray-400 text-xs">No limit</span>
                                    }
                                </TableCell>
                                <TableCell className="text-center">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusStyle[u.status] ?? "bg-gray-100 text-gray-600"}`}>
                                        {u.status}
                                    </span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button
                                            onClick={() => openDetails(u)}
                                            className="bg-[#33450E] border border-white/60 rounded-sm px-3 py-1 text-[12px] text-[#DEDDCB] hover:animate-pulse">
                                            Details
                                        </button>
                                        <button
                                            onClick={() => handleDelete(u.id)}
                                            disabled={loading}
                                            className="bg-red-600 border border-white/60 rounded-sm px-3 py-1 text-[12px] text-white hover:bg-red-700 disabled:opacity-50">
                                            Delete
                                        </button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            <Sheet
                open={selected !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setSelected(null)
                        setIsEditing(false)
                        setEditingLimit(false)
                    }
                }}
            >
                <SheetContent className="overflow-y-auto">
                    <SheetHeader>
                        <SheetTitle>
                            {isEditing ? "Edit Member" : "Member Details"}
                        </SheetTitle>
                        <SheetDescription>
                            {isEditing
                                ? "Update member information below"
                                : "Full information for this family member"}
                        </SheetDescription>
                    </SheetHeader>

                    {/* ── View mode ── */}
                    {selected && !isEditing && (
                        <div className="mt-6 flex flex-col gap-4 px-4">

                            <div className="flex justify-center mb-2">
                                <div className="w-16 h-16 rounded-full bg-[#33450E] flex items-center justify-center text-xl font-bold text-[#DEDDCB]">
                                    {initials(selected.name)}
                                </div>
                            </div>

                            <DetailRow label="Name"
                                       value={selected.name} />
                            <DetailRow label="Email"
                                       value={selected.email || "—"} />
                            <DetailRow label="Phone"
                                       value={selected.phone || "—"} />
                            <DetailRow label="Relation"
                                       value={selected.relation || "—"} />
                            <DetailRow label="Status"
                                       value={selected.status} />
                            <DetailRow label="Total Spent"
                                       value={`৳ ${Number(selected.totalSpent || 0).toLocaleString()}`} />
                            <DetailRow label="Member Since"
                                       value={selected.createdAt || "—"} />

                            {/* Status change */}
                            <div className="flex flex-col gap-1">
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                    Change Status
                                </p>
                                <select
                                    value={selected.status}
                                    onChange={e =>
                                        handleStatusChange(selected.id, e.target.value)}
                                    className={inputClass}
                                >
                                    <option value="ACTIVE">Active</option>
                                    <option value="INACTIVE">Inactive</option>
                                    <option value="SUSPENDED">Suspended</option>
                                </select>
                            </div>

                            {/* Spending limit */}
                            <div className="flex flex-col gap-2">
                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                                    Monthly Spending Limit
                                </p>
                                {editingLimit ? (
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            placeholder="Amount in ৳"
                                            value={limitValue}
                                            onChange={e => setLimitValue(e.target.value)}
                                            className="flex-1 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#33450E]"
                                        />
                                        <button
                                            disabled={loading}
                                            onClick={() => saveLimit(selected.id)}
                                            className="px-3 py-1.5 bg-[#33450E] text-[#DEDDCB] text-xs font-bold rounded-lg disabled:opacity-50">
                                            Save
                                        </button>
                                        <button
                                            onClick={() => {
                                                setEditingLimit(false)
                                                setLimitValue("")
                                            }}
                                            className="px-3 py-1.5 border border-gray-300 text-gray-600 text-xs font-bold rounded-lg">
                                            Cancel
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between bg-white/40 rounded-lg px-3 py-2 border border-gray-200">
                                        <span className="text-sm font-semibold text-[#33450E]">
                                            {selected.spendingLimit
                                                ? `৳ ${Number(selected.spendingLimit).toLocaleString()}`
                                                : "No limit set"
                                            }
                                        </span>
                                        <button
                                            onClick={() => {
                                                setEditingLimit(true)
                                                setLimitValue(
                                                    selected.spendingLimit?.toString() ?? "")
                                            }}
                                            className="text-xs text-[#33450E] font-semibold underline">
                                            {selected.spendingLimit ? "Change" : "Set limit"}
                                        </button>
                                    </div>
                                )}

                                {selected.spendingLimit && (
                                    <div>
                                        <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                                            <span>Used this month</span>
                                            <span>
                                                ৳ {Number(selected.totalSpent || 0).toLocaleString()} /
                                                ৳ {Number(selected.spendingLimit).toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all ${
                                                    (Number(selected.totalSpent || 0) /
                                                        Number(selected.spendingLimit)) >= 0.8
                                                        ? "bg-red-500"
                                                        : "bg-[#33450E]"
                                                }`}
                                                style={{
                                                    width: `${Math.min(
                                                        Math.round(
                                                            (Number(selected.totalSpent || 0) /
                                                                Number(selected.spendingLimit)) * 100
                                                        ), 100
                                                    )}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-2 mt-2">
                                <button
                                    onClick={startEditing}
                                    className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-semibold">
                                    Edit Details
                                </button>
                                <button
                                    disabled={loading}
                                    onClick={() => handleDelete(selected.id)}
                                    className="w-full py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm font-semibold disabled:opacity-50">
                                    {loading ? "Deleting…" : "Delete"}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* ── Edit mode ── */}
                    {selected && isEditing && (
                        <div className="mt-6 flex flex-col gap-3 px-4">

                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Full Name</label>
                                <input
                                    value={editForm.name}
                                    onChange={e =>
                                        setEditForm({ ...editForm, name: e.target.value })}
                                    className={inputClass}
                                    placeholder="Full name"
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Email</label>
                                <input
                                    type="email"
                                    value={editForm.email}
                                    onChange={e =>
                                        setEditForm({ ...editForm, email: e.target.value })}
                                    className={inputClass}
                                    placeholder="email@example.com"
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Phone</label>
                                <input
                                    type="tel"
                                    value={editForm.phone}
                                    onChange={e =>
                                        setEditForm({ ...editForm, phone: e.target.value })}
                                    className={inputClass}
                                    placeholder="01XXXXXXXXX"
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold">Relation</label>
                                <select
                                    value={editForm.relation}
                                    onChange={e =>
                                        setEditForm({ ...editForm, relation: e.target.value })}
                                    className={inputClass}
                                >
                                    {RELATIONS.map(r => (
                                        <option key={r} value={r}>{r}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex gap-2 mt-4">
                                <button
                                    onClick={() => setIsEditing(false)}
                                    className="w-full py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-semibold hover:bg-gray-50">
                                    Cancel
                                </button>
                                <button
                                    onClick={handleUpdate}
                                    disabled={isSaving}
                                    className="w-full py-2 bg-[#33450E] text-[#DEDDCB] rounded-md text-sm font-semibold disabled:opacity-50">
                                    {isSaving ? "Saving…" : "Save Changes"}
                                </button>
                            </div>
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </>
    )
}