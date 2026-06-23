"use client";

import Link from "next/link";

export default function Sidebar() {
    return (
        <aside className="w-[220px] h-screen bg-white border-r border-slate-200 flex flex-col shrink-0">

            <div className="p-4">

                <Link
                    href="/"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-600 text-white font-semibold transition-all duration-200 hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
                >
                    <span>🏠</span>
                    Dashboard
                </Link>

            </div>

            <div className="flex-1" />

            <div className="p-4 border-t border-slate-200">

                <button className="w-full border border-slate-300 rounded-xl py-3 text-slate-700 hover:bg-slate-50">
                    🎧 Support
                </button>

            </div>

        </aside>
    );
}