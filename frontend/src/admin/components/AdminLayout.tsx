import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import { Toaster } from "@/components/ui/toaster";
import { getToken } from "../adminApi";
import { Navigate } from "react-router-dom";

export default function AdminLayout() {
    const [collapsed, setCollapsed] = useState(true);

    if (!getToken()) {
        return <Navigate to="/admin/login" replace />;
    }

    return (
        <div className="min-h-screen flex bg-background text-foreground">
            <AdminSidebar
                collapsed={collapsed}
                onToggle={() => setCollapsed((v) => !v)}
            />

            <div className="flex-1 flex flex-col">
                <header className="h-14 flex items-center gap-3 px-4 bg-card border-b md:hidden">
                    <button
                        onClick={() => setCollapsed(false)}
                        className="p-2 rounded hover:bg-muted"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                    <span className="font-semibold">Admin</span>
                </header>

                <main className="flex-1 p-4 overflow-auto bg-background">
                    <Outlet />
                </main>
            </div>

            <Toaster />
        </div>
    );
}
