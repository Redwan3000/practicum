import SubuserSidebar from "@/components/SubuserSidebar"

export default function SubuserLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen w-screen overflow-hidden bg-[#f5f4ee] p-3 gap-3">
            <div className="h-full w-1/6 shrink-0">
                <SubuserSidebar />
            </div>
            <div className="flex-1 h-full overflow-y-auto">
                {children}
            </div>
        </div>
    )
}