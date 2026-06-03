"use client"

import { useState, useEffect } from "react"
import { useRouter }           from "next/navigation"
import { Separator }           from "@/components/ui/separator"
import { getProfile,
    updateProfile,
    changePassword }      from "@/lib/services/userService"
import { logout }              from "@/lib/services/authService"

const inputClass = `
    w-full border border-white/20 rounded-lg px-3 py-2 text-sm
    bg-white/10 text-white placeholder:text-white/30
    focus:outline-none focus:ring-2 focus:ring-white/40
`

export default function AdminSettings() {
    const router = useRouter()

    const [profile, setProfile] = useState({
        firstName: "",
        lastName:  "",
        email:     "",
        phone:     "",
    })
    const [profileLoading, setProfileLoading] = useState(true)
    const [profileSaved,   setProfileSaved]   = useState(false)
    const [profileError,   setProfileError]   = useState("")

    const [passwords, setPasswords] = useState({
        current: "", newPass: "", confirm: "",
    })
    const [passwordSaved, setPasswordSaved] = useState(false)
    const [passwordError, setPasswordError] = useState("")

    useEffect(() => {
        getProfile()
            .then(data => {
                setProfile({
                    firstName: data.firstName || "",
                    lastName:  data.lastName  || "",
                    email:     data.email     || "",
                    phone:     data.phone     || "",
                })
            })
            .catch(() => {})
            .finally(() => setProfileLoading(false))
    }, [])

    function handleProfileChange(
        e: React.ChangeEvent<HTMLInputElement>
    ) {
        setProfile({ ...profile, [e.target.name]: e.target.value })
        setProfileSaved(false)
        setProfileError("")
    }

    function handlePasswordChange(
        e: React.ChangeEvent<HTMLInputElement>
    ) {
        setPasswords({ ...passwords, [e.target.name]: e.target.value })
        setPasswordSaved(false)
        setPasswordError("")
    }

    async function saveProfile() {
        try {
            const updated = await updateProfile({
                firstName: profile.firstName,
                lastName:  profile.lastName,
                email:     profile.email,
                phone:     profile.phone,
            })
            setProfile({
                firstName: updated.firstName,
                lastName:  updated.lastName,
                email:     updated.email,
                phone:     updated.phone,
            })
            setProfileSaved(true)
        } catch (err: any) {
            setProfileError(err.message || "Failed to save profile")
        }
    }

    async function handleSavePassword() {
        if (!passwords.current)
            return setPasswordError("Enter your current password")
        if (passwords.newPass.length < 6)
            return setPasswordError("At least 6 characters required")
        if (passwords.newPass !== passwords.confirm)
            return setPasswordError("Passwords do not match")
        try {
            await changePassword({
                currentPassword: passwords.current,
                newPassword:     passwords.newPass,
            })
            setPasswordSaved(true)
            setPasswords({ current: "", newPass: "", confirm: "" })
        } catch (err: any) {
            setPasswordError(err.message || "Failed to change password")
        }
    }

    function handleLogout() {
        logout()
        router.push("/login")
    }

    const fullName =
        `${profile.firstName} ${profile.lastName}`.trim()

    function initials(name: string) {
        return name
            .split(" ")
            .filter(Boolean)
            .map(n => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2) || "AD"
    }

    return (
        <main className="h-full flex flex-col w-full gap-4">

            {/* Header */}
            <div className="w-full bg-[#1a1a2e] rounded-3xl px-8 py-4">
                <h1 className="text-xl font-bold text-white">Settings</h1>
                <p className="text-xs text-white/40 mt-0.5">
                    Manage your admin account
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4 flex-1">

                {/* Left — profile */}
                <div className="flex flex-col gap-4">

                    {/* Avatar card */}
                    <div className="bg-[#1a1a2e] rounded-2xl p-6
                        flex flex-col items-center gap-3">
                        <div className="w-20 h-20 rounded-full
                            bg-red-700 flex items-center justify-center
                            text-3xl font-bold text-white">
                            {profileLoading ? "…" : initials(fullName)}
                        </div>
                        <div className="text-center">
                            <p className="font-bold text-white text-lg">
                                {profileLoading ? "Loading…" : fullName || "—"}
                            </p>
                            <p className="text-white/50 text-xs mt-0.5">
                                {profile.email}
                            </p>
                            <p className="text-white/50 text-xs">
                                {profile.phone}
                            </p>
                        </div>
                        <span className="text-[10px] px-3 py-1 rounded-full
                            bg-red-500/20 text-red-400 font-semibold
                            uppercase tracking-wide">
                            Admin Account
                        </span>
                    </div>

                    {/* Profile form */}
                    <div className="bg-[#1a1a2e] rounded-2xl p-5
                        flex flex-col gap-3 flex-1">
                        <p className="text-sm font-bold text-white">
                            Personal Information
                        </p>
                        <Separator className="bg-white/10" />

                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-semibold
                                text-white/60">
                                First Name
                            </label>
                            <input name="firstName"
                                   value={profile.firstName}
                                   onChange={handleProfileChange}
                                   className={inputClass}
                                   placeholder="First name" />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-semibold
                                text-white/60">
                                Last Name
                            </label>
                            <input name="lastName"
                                   value={profile.lastName}
                                   onChange={handleProfileChange}
                                   className={inputClass}
                                   placeholder="Last name" />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-semibold
                                text-white/60">
                                Email
                            </label>
                            <input name="email" type="email"
                                   value={profile.email}
                                   onChange={handleProfileChange}
                                   className={inputClass}
                                   placeholder="admin@example.com" />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-semibold
                                text-white/60">
                                Phone
                            </label>
                            <input name="phone" type="tel"
                                   value={profile.phone}
                                   onChange={handleProfileChange}
                                   className={inputClass}
                                   placeholder="01XXXXXXXXX" />
                        </div>

                        {profileError && (
                            <p className="text-xs text-red-400 bg-red-500/10
                                px-3 py-2 rounded-lg">
                                {profileError}
                            </p>
                        )}

                        <button onClick={saveProfile}
                                className="w-full py-2 bg-red-700 text-white
                            text-sm font-bold rounded-lg hover:bg-red-800
                            transition-colors mt-auto">
                            {profileSaved
                                ? "✓ Profile Saved"
                                : "Save Profile"}
                        </button>
                    </div>
                </div>

                {/* Right — password + danger */}
                <div className="flex flex-col gap-4">

                    {/* Password */}
                    <div className="bg-[#1a1a2e] rounded-2xl p-5
                        flex flex-col gap-3 flex-1">
                        <p className="text-sm font-bold text-white">
                            Change Password
                        </p>
                        <Separator className="bg-white/10" />

                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-semibold
                                text-white/60">
                                Current Password
                            </label>
                            <input name="current" type="password"
                                   value={passwords.current}
                                   onChange={handlePasswordChange}
                                   className={inputClass}
                                   placeholder="••••••••" />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-semibold
                                text-white/60">
                                New Password
                            </label>
                            <input name="newPass" type="password"
                                   value={passwords.newPass}
                                   onChange={handlePasswordChange}
                                   className={inputClass}
                                   placeholder="••••••••" />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-xs font-semibold
                                text-white/60">
                                Confirm New Password
                            </label>
                            <input name="confirm" type="password"
                                   value={passwords.confirm}
                                   onChange={handlePasswordChange}
                                   className={inputClass}
                                   placeholder="••••••••" />
                        </div>

                        {passwordError && (
                            <p className="text-xs text-red-400 bg-red-500/10
                                px-3 py-2 rounded-lg">
                                {passwordError}
                            </p>
                        )}

                        <button onClick={handleSavePassword}
                                className="w-full py-2 bg-red-700 text-white
                            text-sm font-bold rounded-lg hover:bg-red-800
                            transition-colors mt-auto">
                            {passwordSaved
                                ? "✓ Password Updated"
                                : "Update Password"}
                        </button>
                    </div>

                    {/* Danger zone */}
                    <div className="bg-red-950/40 border border-red-900/40
                        rounded-2xl p-5 flex flex-col gap-3">
                        <p className="text-sm font-bold text-red-400">
                            Danger Zone
                        </p>
                        <Separator className="bg-red-900/30" />
                        <p className="text-xs text-red-400/60">
                            These actions are permanent and cannot be undone.
                        </p>
                        <button onClick={handleLogout}
                                className="w-full py-2 border border-red-700/50
                            text-red-400 text-sm font-semibold rounded-lg
                            hover:bg-red-900/30 transition-colors">
                            Log Out
                        </button>
                    </div>
                </div>
            </div>
        </main>
    )
}