"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"

const TYPES      = ["ALL", "INCOME", "EXPENSE", "TRANSFER"]
const CATEGORIES = [
    "ALL", "FOOD", "GROCERY", "CLOTHING",
    "TRANSPORT", "UTILITIES", "HEALTH", "EDUCATION", "OTHER",
]
const MONTHS = [
    { value: "ALL",     label: "All time"       },
    { value: "2025-05", label: "May 2025"       },
    { value: "2025-04", label: "April 2025"     },
    { value: "2025-03", label: "March 2025"     },
    { value: "2025-02", label: "February 2025"  },
    { value: "2025-01", label: "January 2025"   },
]

const selectClass = `
    text-sm bg-white/60 border border-white/40 rounded-lg px-3 py-1.5
    text-[#33450E] font-medium focus:outline-none focus:ring-2
    focus:ring-[#33450E] cursor-pointer
`

type SubUserOption = {
    id:   number
    name: string
}

export default function ReportFilters({
                                          currentMonth,
                                          currentType,
                                          currentCategory,
                                          currentMember,
                                          months,
                                          subUsers,
                                      }: {
    currentMonth:    string
    currentType:     string
    currentCategory: string
    currentMember:   string
    months:          { value: string; label: string }[]
    subUsers:        SubUserOption[]
}) {
    const router       = useRouter()
    const pathname     = usePathname()
    const searchParams = useSearchParams()

    function update(key: string, value: string) {
        const params = new URLSearchParams(searchParams.toString())
        params.set(key, value)
        router.push(`${pathname}?${params.toString()}`)
    }

    return (
        <div className="flex items-center gap-2 flex-wrap">

            {/* Month */}
            <select
                className={selectClass}
                value={currentMonth}
                onChange={e => update("month", e.target.value)}
            >
                {months.map(m => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                ))}
            </select>

            {/* Type */}
            <select
                className={selectClass}
                value={currentType}
                onChange={e => update("type", e.target.value)}
            >
                {TYPES.map(t => (
                    <option key={t} value={t}>
                        {t === "ALL" ? "All types" : t}
                    </option>
                ))}
            </select>

            {/* Category */}
            <select
                className={selectClass}
                value={currentCategory}
                onChange={e => update("category", e.target.value)}
            >
                {CATEGORIES.map(c => (
                    <option key={c} value={c}>
                        {c === "ALL" ? "All categories" : c}
                    </option>
                ))}
            </select>

            {/* Member */}
            <select
                className={selectClass}
                value={currentMember}
                onChange={e => update("member", e.target.value)}
            >
                <option value="ALL">All members</option>
                {subUsers.map(u => (
                    <option key={u.id} value={u.id.toString()}>
                        {u.name}
                    </option>
                ))}
            </select>

        </div>
    )
}