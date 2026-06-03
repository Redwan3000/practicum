"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

const NAV = [
    {
        group: "Menu",
        links: [
            {
                href: "/subuser/dashboard",
                label: "Dashboard",
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                        <path fillRule="evenodd" d="M3 6a3 3 0 0 1 3-3h2.25a3 3 0 0 1 3 3v2.25a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6Zm9.75 0a3 3 0 0 1 3-3H18a3 3 0 0 1 3 3v2.25a3 3 0 0 1-3 3h-2.25a3 3 0 0 1-3-3V6ZM3 15.75a3 3 0 0 1 3-3h2.25a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-2.25Zm9.75 0a3 3 0 0 1 3-3H18a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3h-2.25a3 3 0 0 1-3-3v-2.25Z" clipRule="evenodd" />
                    </svg>
                ),
            },
            {
                href: "/subuser/expenses",
                label: "Transactions",
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
                    </svg>
                ),
            },
            {
                href: "/subuser/accounts",
                label: "Accounts",
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                    </svg>
                ),
            },

            {
                href: "/subuser/reports",
                label: "Reports",
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                    </svg>
                ),
            },
        ],
    },
    {
        group: "General",
        links: [
            {
                href: "/subuser/settings",
                label: "Settings",
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                        <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 0 0-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 0 0-2.282.819l-.922 1.597a1.875 1.875 0 0 0 .432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 0 0 0 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 0 0-.432 2.385l.922 1.597a1.875 1.875 0 0 0 2.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 0 0 2.28-.819l.923-1.597a1.875 1.875 0 0 0-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 0 0 0-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 0 0-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 0 0-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 0 0-1.85-1.567h-1.843ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z" clipRule="evenodd" />
                    </svg>
                ),
            },
        ],
    },
]

const CURRENT_SUBUSER = { id: 1, name: "Sumaiya Khanam" }

export default function SubuserSidebar() {
    const pathname = usePathname()

    function isActive(href: string) {
        if (href === "/subuser/dashboard") return pathname === "/subuser/dashboard"
        return pathname.startsWith(href)
    }

    return (
        <div className="min-h-full w-full p-3 bg-[#DEDDCB] backdrop-blur-md shadow-sm border-r border-white/40 flex flex-col rounded-xl">

            <div className="flex justify-start items-center mb-6 min-w-full">
                <Image src="/sidebarIcons/main_logo.png" width={50} height={50} alt="logo" className="animate-pulse" />
                <h1 className="font-semibold font-serif text-[26px] text-emerald-950">Haltrack</h1>
            </div>

            <nav className="flex flex-col gap-1 flex-1 p-1">
                {NAV.map((group) => (
                    <div key={group.group} className="mb-3">
                        <p className="text-xs font-semibold text-black/40 uppercase tracking-widest mb-2 pl-2">
                            {group.group}
                        </p>
                        {group.links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`
                                    flex items-center gap-3 px-3 py-2 rounded-lg text-sm
                                    font-medium transition-all duration-150 mb-1
                                    ${isActive(link.href)
                                    ? "bg-[#33450E] text-[#DEDDCB] shadow-sm"
                                    : "text-emerald-950 hover:bg-white/50"
                                }
                                `}
                            >
                                <span className={isActive(link.href) ? "text-[#DEDDCB]" : "text-emerald-900"}>
                                    {link.icon}
                                </span>
                                {link.label}
                                {isActive(link.href) && (
                                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#DEDDCB]" />
                                )}
                            </Link>
                        ))}
                    </div>
                ))}
            </nav>

            <div className="mt-auto pt-3 border-t border-white/40">
                <Link
                    href="/subuser/settings"
                    className={`
                        flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-150
                        ${isActive("/subuser/settings") ? "bg-[#33450E] text-[#DEDDCB]" : "hover:bg-white/50"}
                    `}
                >
                    <div className="w-8 h-8 rounded-full bg-[#33450E] flex items-center justify-center text-[#DEDDCB] text-xs font-bold shrink-0">
                        {CURRENT_SUBUSER.name.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                    </div>
                    <div className="flex flex-col min-w-0">
                        <span className={`text-xs font-semibold truncate ${isActive("/subuser/settings") ? "text-[#DEDDCB]" : "text-emerald-950"}`}>
                            {CURRENT_SUBUSER.name}
                        </span>
                        <span className="text-[10px] text-muted-foreground">Member account</span>
                    </div>
                </Link>
            </div>

        </div>
    )
}