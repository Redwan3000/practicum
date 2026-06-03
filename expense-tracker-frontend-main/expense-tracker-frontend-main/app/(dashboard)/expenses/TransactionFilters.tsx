"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { SubUser } from "@/types/subuser"

const TYPES      = ["ALL", "INCOME", "EXPENSE", "TRANSFER"]
const CATEGORIES = ["ALL", "FOOD", "GROCERY", "CLOTHING", "TRANSPORT", "UTILITIES", "HEALTH", "EDUCATION", "OTHER"]
const MONTHS     = [
    { value: "ALL",     label: "All time"       },
    { value: "2025-04", label: "April 2025"     },
    { value: "2025-03", label: "March 2025"     },
    { value: "2025-02", label: "February 2025"  },
    { value: "2025-01", label: "January 2025"   },
]
const PROVIDER = [
  "DBBL",
"CITY",
"CASH WALLET",
"BKASH",
"NAGAD",
"ROCKET"]

const selectClass = `
    text-sm bg-white/60 border border-white/40 rounded-lg px-3 py-1.5
    text-[#33450E] font-medium focus:outline-none focus:ring-2
    focus:ring-[#33450E] cursor-pointer
`

export default function TransactionFilters({
                                               currentType, currentCategory, currentMonth, currentMember, subUsers,
                                           }: {
    currentType:     string
    currentCategory: string
    currentMonth:    string
    currentMember:   string
    subUsers:        SubUser[]
}) {
    const router       = useRouter()
    const pathname     = usePathname()
    const searchParams = useSearchParams()

    function update(key: string, value: string) {
        const params = new URLSearchParams(searchParams.toString())
        params.set(key, value)
        params.set("page", "1")
        router.push(`${pathname}?${params.toString()}`)
    }

    return (
        <div className="flex items-center gap-2 flex-wrap">
            <select className={selectClass} value={currentMonth}
                    onChange={e => update("month", e.target.value)}>
                {MONTHS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
            </select>

            <select className={selectClass} value={currentType}
                    onChange={e => update("type", e.target.value)}>
                {TYPES.map(t => (
                    <option key={t} value={t}>{t === "ALL" ? "All types" : t}</option>
                ))}
            </select>

            <select className={selectClass} value={currentCategory}
                    onChange={e => update("category", e.target.value)}>
                {CATEGORIES.map(c => (
                    <option key={c} value={c}>{c === "ALL" ? "All categories" : c}</option>
                ))}
            </select>

            <select className={selectClass} value={currentCategory}
                    onChange={e => update("provider", e.target.value)}>
                {PROVIDER.map(c => (
                    <option key={c} value={c}>{c === "ALL" ? "All categories" : c}</option>
                ))}
            </select>

            {/* Member filter — shows main user + all subusers */}
            <select className={selectClass} value={currentMember}
                    onChange={e => update("member", e.target.value)}>
                <option value="ALL">All members</option>
                <option value="2001">Main user (me)</option>
                {subUsers.map(u => (
                    <option key={u.id} value={u.id.toString()}>{u.name}</option>
                ))}
            </select>
        </div>
    )
}