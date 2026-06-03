"use client"

import Link  from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

const NAV = [
    {
        group: "Overview",
        links: [
            {
                href:  "/admin/dashboard",
                label: "Dashboard",
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                         fill="currentColor" className="size-5">
                        <path fillRule="evenodd" d="M3 6a3 3 0 0 1 3-3h2.25a3 3 0 0 1 3 3v2.25a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6Zm9.75 0a3 3 0 0 1 3-3H18a3 3 0 0 1 3 3v2.25a3 3 0 0 1-3 3h-2.25a3 3 0 0 1-3-3V6ZM3 15.75a3 3 0 0 1 3-3h2.25a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-2.25Zm9.75 0a3 3 0 0 1 3-3H18a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3h-2.25a3 3 0 0 1-3-3v-2.25Z" clipRule="evenodd" />
                    </svg>
                ),
            },
        ],
    },
    {
        group: "Management",
        links: [
            {
                href:  "/admin/users",
                label: "Users",
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                         viewBox="0 0 24 24" strokeWidth={1.5}
                         stroke="currentColor" className="size-5">
                        <path strokeLinecap="round" strokeLinejoin="round"
                              d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                    </svg>
                ),
            },
            {
                href:  "/admin/accounts",
                label: "Accounts",
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                         viewBox="0 0 24 24" strokeWidth={1.5}
                         stroke="currentColor" className="size-5">
                        <path strokeLinecap="round" strokeLinejoin="round"
                              d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                    </svg>
                ),
            },
            {
                href:  "/admin/transactions",
                label: "Transactions",
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                         viewBox="0 0 24 24" strokeWidth={1.5}
                         stroke="currentColor" className="size-5">
                        <path strokeLinecap="round" strokeLinejoin="round"
                              d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
                    </svg>
                ),
            },
            {
                href:  "/admin/reports",
                label: "Reports",
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                         viewBox="0 0 24 24" strokeWidth={1.5}
                         stroke="currentColor" className="size-5">
                        <path strokeLinecap="round" strokeLinejoin="round"
                              d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                    </svg>
                ),
            },
        ],
    },
    {
        group: "General",
        links: [
            {
                href:  "/admin/settings",
                label: "Settings",
                icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                         fill="currentColor" className="size-5">
                        <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 0 0-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 0 0-2.282.819l-.922 1.597a1.875 1.875 0 0 0 .432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 0 0 0 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 0 0-.432 2.385l.922 1.597a1.875 1.875 0 0 0 2.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 0 0 2.28-.819l.923-1.597a1.875 1.875 0 0 0-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 0 0 0-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 0 0-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 0 0-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 0 0-1.85-1.567h-1.843ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z" clipRule="evenodd" />
                    </svg>
                ),
            },
        ],
    },
]

export default function AdminSidebar() {
    const pathname = usePathname()

    function isActive(href: string) {
        if (href === "/admin/dashboard") return pathname === "/admin/dashboard"
        return pathname.startsWith(href)
    }

    return (
        <div className="h-full w-full p-3 bg-[#1a1a2e] shadow-sm flex flex-col rounded-xl overflow-hidden">

            {/* Logo */}
            <div className="flex items-center gap-2 mb-6 shrink-0">
                <Image src="/sidebarIcons/main_logo.png"
                       width={40} height={40} alt="logo"
                       className="animate-pulse shrink-0" />
                <div className="min-w-0">
                    <h1 className="font-semibold font-serif text-lg text-white leading-tight truncate">
                        Haltrack
                    </h1>
                    <p className="text-[10px] text-red-400 font-semibold uppercase tracking-widest">
                        Admin Panel
                    </p>
                </div>
            </div>

            {/* Nav */}
            <nav className="flex flex-col gap-1 flex-1 overflow-y-auto">
                {NAV.map((group) => (
                    <div key={group.group} className="mb-3">
                        <p className="text-[10px] font-semibold text-white/30 uppercase tracking-widest mb-2 pl-2 truncate">
                            {group.group}
                        </p>
                        {group.links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`
                                    flex items-center gap-2 px-3 py-2 rounded-lg
                                    text-sm font-medium transition-all duration-150 mb-1
                                    ${isActive(link.href)
                                    ? "bg-red-700 text-white shadow-sm"
                                    : "text-white/60 hover:bg-white/10 hover:text-white"
                                }
                                `}
                            >
                                <span className="shrink-0">{link.icon}</span>
                                <span className="truncate">{link.label}</span>
                                {isActive(link.href) && (
                                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                                )}
                            </Link>
                        ))}
                    </div>
                ))}
            </nav>

            {/* User pill */}
            <div className="mt-auto pt-3 border-t border-white/10 shrink-0">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-red-700 flex items-center justify-center text-white text-xs font-bold shrink-0">
                        AD
                    </div>
                    <div className="flex flex-col min-w-0">
                        <span className="text-xs font-semibold text-white truncate">
                            Admin
                        </span>
                        <span className="text-[10px] text-white/40 truncate">
                            Super admin
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}