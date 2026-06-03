"use client"

import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { useEffect, useState, useTransition }       from "react"

export function Searchbar() {
    const router       = useRouter()
    const pathname     = usePathname()
    const searchParams = useSearchParams()
    const [isPending, startTransition] = useTransition()
    const [value, setValue] = useState(
        searchParams.get("keyword") ?? ""
    )

    useEffect(() => {
        setValue(searchParams.get("keyword") ?? "")
    }, [searchParams])

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const val = e.target.value
        setValue(val)

        const params = new URLSearchParams(searchParams.toString())
        if (val) {
            params.set("keyword", val)
        } else {
            params.delete("keyword")
        }
        params.set("page", "1")

        startTransition(() => {
            router.push(`${pathname}?${params.toString()}`)
        })
    }

    function handleClear() {
        setValue("")
        const params = new URLSearchParams(searchParams.toString())
        params.delete("keyword")
        params.set("page", "1")
        router.push(`${pathname}?${params.toString()}`)
    }

    return (
        <div className="flex items-center gap-2 bg-white/60 border border-white/40 rounded-xl px-4 py-2 w-80">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                 viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"
                 className={`w-4 h-4 shrink-0 ${
                     isPending
                         ? "text-gray-400 animate-pulse"
                         : "text-[#33450E]"
                 }`}>
                <path strokeLinecap="round" strokeLinejoin="round"
                      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            <input
                type="text"
                placeholder="Search..."
                value={value}
                onChange={handleChange}
                className="bg-transparent text-sm text-[#33450E] placeholder:text-[#33450E]/50 focus:outline-none flex-1 min-w-0"
            />
            {value && (
                <button
                    onClick={handleClear}
                    className="text-[#33450E]/50 hover:text-[#33450E] text-xs shrink-0">
                    ✕
                </button>
            )}
        </div>
    )
}