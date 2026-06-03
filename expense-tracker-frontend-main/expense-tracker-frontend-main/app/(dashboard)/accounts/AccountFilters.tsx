"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"

const selectClass = `
    text-sm bg-white/60 border border-white/40 rounded-lg px-3 py-1.5
    text-[#33450E] font-medium focus:outline-none focus:ring-2
    focus:ring-[#33450E] cursor-pointer
`

export default function AccountFilters({
                                           currentMethod,
                                           currentProvider,
                                           currentStatus,
                                           uniqueProviders
                                       }: {
    currentMethod: string
    currentProvider: string
    currentStatus: string
    uniqueProviders: string[]
}) {
    const router       = useRouter()
    const pathname     = usePathname()
    const searchParams = useSearchParams()

    function update(key: string, value: string) {
        const params = new URLSearchParams(searchParams.toString())

        if (value === "ALL") {
            params.delete(key)
        } else {
            params.set(key, value)
        }

        // If the user changes the method (e.g. Bank to MFS), clear the provider
        // so it doesn't get stuck searching for a Bank provider inside MFS accounts
        if (key === "method") {
            params.delete("provider")
        }

        router.push(`${pathname}?${params.toString()}`)
    }

    return (
        <div className="flex items-center gap-2 flex-wrap">
            {/* Method Filter */}
            <select className={selectClass} value={currentMethod}
                    onChange={e => update("method", e.target.value)}>
                <option value="ALL">All Methods</option>
                <option value="Bank">Bank</option>
                <option value="MFS">MFS</option>
                <option value="Cash">Cash</option>
            </select>

            {/* Provider Filter (Dynamically populated from your existing accounts!) */}
            <select className={selectClass} value={currentProvider}
                    onChange={e => update("provider", e.target.value)}>
                <option value="ALL">All Providers</option>
                {uniqueProviders.map(p => (
                    <option key={p} value={p}>{p}</option>
                ))}
            </select>

            {/* Status Filter */}
            <select className={selectClass} value={currentStatus}
                    onChange={e => update("status", e.target.value)}>
                <option value="ALL">All Statuses</option>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
                <option value="SUSPENDED">Suspended</option>
            </select>
        </div>
    )
}