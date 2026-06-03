export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex justify-center items-center h-screen w-screen bg-white p-6">
            <div className="flex h-full justify-center items-center w-[95%] bg-[#F2F2F2] rounded-sm">
                {children}
            </div>
        </div>
    )
}