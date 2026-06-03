"use client"

import { useState }      from "react"
import { useRouter }     from "next/navigation"
import { createSubUser } from "@/lib/services/subUserService"
import {
    Dialog, DialogContent, DialogHeader,
    DialogTitle, DialogDescription,
} from "@/components/ui/dialog"

const RELATIONS = ["Spouse", "Child", "Parent", "Sibling", "Other"]

const inputClass = `
    w-full border border-gray-300 rounded-md px-3 py-2 text-sm
    focus:outline-none focus:ring-2 focus:ring-[#33450E] bg-white
`

export default function AddSubUserDialog() {
    const [open,    setOpen]    = useState(false)
    const [error,   setError]   = useState("")
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const [form, setForm] = useState({
        name:         "",
        email:        "",
        phone:        "",
        relation:     "Spouse",
        username:     "",
        password:     "",
        spendingLimit:"",
    })

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        setForm({ ...form, [e.target.name]: e.target.value })
        setError("")
    }

    async function handleSubmit() {
        if (!form.name)  return setError("Name is required")
        if (!form.email) return setError("Email is required")
        if (!form.phone) return setError("Phone is required")
        if (form.username && !form.password)
            return setError("Password required when username is set")

        setLoading(true)
        try {
            await createSubUser({
                name:     form.name,
                email:    form.email,
                phone:    form.phone,
                relation: form.relation,
                username: form.username  || undefined,
                password: form.password  || undefined,
                spendingLimit: form.spendingLimit
                    ? Number(form.spendingLimit) : undefined,
            })
            setForm({
                name: "", email: "", phone: "",
                relation: "Spouse", username: "",
                password: "", spendingLimit: "",
            })
            setOpen(false)
            router.refresh()
        } catch (err: any) {
            setError(err.message || "Failed to add member")
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="px-5 py-2 font-bold rounded-xl bg-[#33450E] hover:animate-pulse text-[#DEDDCB] text-sm">
                + Add Member
            </button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Add Family Member</DialogTitle>
                        <DialogDescription>
                            Add a subuser under your account.
                            Provide a username and password so they can log in.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="flex flex-col gap-3 mt-4">

                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-semibold">Full Name</label>
                            <input name="name" value={form.name}
                                   onChange={handleChange}
                                   placeholder="e.g. Sumaiya Khanam"
                                   className={inputClass} />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-semibold">Email</label>
                            <input name="email" type="email" value={form.email}
                                   onChange={handleChange}
                                   placeholder="e.g. sumaiya@gmail.com"
                                   className={inputClass} />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-semibold">Phone</label>
                            <input name="phone" type="tel" value={form.phone}
                                   onChange={handleChange}
                                   placeholder="e.g. 01711111111"
                                   className={inputClass} />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-semibold">Relation</label>
                            <select name="relation" value={form.relation}
                                    onChange={handleChange} className={inputClass}>
                                {RELATIONS.map(r => (
                                    <option key={r} value={r}>{r}</option>
                                ))}
                            </select>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-semibold">
                                Monthly Spending Limit (৳)
                                <span className="text-gray-400 font-normal ml-1">
                                    (optional)
                                </span>
                            </label>
                            <input name="spendingLimit" type="number"
                                   value={form.spendingLimit}
                                   onChange={handleChange}
                                   placeholder="e.g. 5000 — leave blank for no limit"
                                   className={inputClass} />
                        </div>

                        <div className="border-t pt-3 mt-1">
                            <p className="text-xs font-semibold text-[#33450E] mb-2 uppercase tracking-wide">
                                Login credentials (optional)
                            </p>
                            <p className="text-[11px] text-muted-foreground mb-3">
                                Set a username and password so this member
                                can log in with their own account.
                            </p>

                            <div className="flex flex-col gap-3">
                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">Username</label>
                                    <input name="username" value={form.username}
                                           onChange={handleChange}
                                           placeholder="e.g. sumaiya_k"
                                           className={inputClass} />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="text-sm font-semibold">Password</label>
                                    <input name="password" type="password"
                                           value={form.password}
                                           onChange={handleChange}
                                           placeholder="Min. 6 characters"
                                           className={inputClass} />
                                </div>
                            </div>
                        </div>

                        {error && (
                            <p className="text-xs text-red-600 font-medium bg-red-50 px-3 py-2 rounded-lg">
                                {error}
                            </p>
                        )}

                        <button onClick={handleSubmit} disabled={loading}
                                className="w-full mt-2 py-2 bg-[#33450E] text-[#DEDDCB] font-bold rounded-lg hover:opacity-90 disabled:opacity-60">
                            {loading ? "Adding..." : "Add Member"}
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    )
}