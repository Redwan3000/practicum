import ProfileForm from "@/app/(dashboard)/settings/ProfileForm"

export default function SubuserSettings() {
    return (
        <main className="h-full flex flex-col w-full gap-4">

            <div className="min-w-full bg-[#DEDDCB] rounded-3xl px-8 py-4">
                <h1 className="text-xl font-bold text-[#33450E]">My Settings</h1>
                <p className="text-xs text-muted-foreground mt-0.5">
                    Manage your personal info and password
                </p>
            </div>

            <ProfileForm />

        </main>
    )
}