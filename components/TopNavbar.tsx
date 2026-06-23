"use client";

import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";

import {
    logoutUser,
} from "@/lib/authService";

export default function TopNavbar() {

    const router = useRouter();
    const userEmail = auth.currentUser?.email;

    const handleLogout =
        async () => {

            const confirmed =
                window.confirm(
                    "Logout from Tax Vault?"
                );

            if (!confirmed) {
                return;
            }

            await logoutUser();

            router.push(
                "/login"
            );
        };

    return (

        <header className="h-16 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-6">

            <div>

                <h1 className="text-3xl font-bold text-white">
                    Tax{" "}
                    <span className="text-emerald-500">
                        Vault
                    </span>
                </h1>

            </div>

            <div className="flex items-center gap-3">

                <span className="text-sm text-slate-300">
                  Welcome👋 {userEmail}
                </span>

                {/* <button
                    onClick={
                        handleLogout
                    }
                    className="px-3 py-1.5 text-sm border border-red-500 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition"
                >
                    Logout
                </button> */}

            </div>

        </header>

    );
}