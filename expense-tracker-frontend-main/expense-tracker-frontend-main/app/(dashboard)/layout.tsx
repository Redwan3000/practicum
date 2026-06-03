import { Sidebar } from "@/components/Sidebar"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen w-screen overflow-hidden bg-[#f5f4ee] p-3 gap-3">
            {/* Sidebar — always full viewport height, never grows or shrinks */}
            <div className="h-full w-1/6 shrink-0">
                <Sidebar />
            </div>

            {/* Main content — scrolls independently */}
            <div className="flex-1 h-full overflow-y-auto">
                {children}
            </div>
        </div>
    )
}