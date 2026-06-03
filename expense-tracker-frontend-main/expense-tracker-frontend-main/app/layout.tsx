import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
    title: "Haltrack",
    description: "Family expense tracker",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <body className="bg-[#F2F2F2]">
        {children}
        </body>
        </html>
    )
}