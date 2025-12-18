import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Package,
    Tags,
    ShoppingCart,
    ChevronLeft,
    ChevronRight,
    X,
    LogOut,
    Youtube,
    Megaphone
} from "lucide-react";

import React from "react";
import { clearToken } from "@/lib/api";

export default function AdminSidebar({
    collapsed,
    onToggle,
}: {
    collapsed: boolean;
    onToggle: () => void;
}) {
    const navigate = useNavigate();

    function handleLogout() {
        clearToken();              // 🔑 remove token
        navigate("/admin/login");  // 🚪 redirect
    }

    return (
        <>
            {/* Mobile overlay */}
            {!collapsed && (
                <div
                    onClick={onToggle}
                    className="fixed inset-0 bg-black/40 z-40 md:hidden"
                />
            )}

            <aside
                className={`
        fixed md:static z-50 h-full sm:h-screen
        bg-card text-foreground border-r border-border
        shadow-sm flex flex-col
        transition-all duration-200
        ${collapsed
                        ? "-translate-x-full md:translate-x-0 md:w-16"
                        : "translate-x-0 md:w-64 w-screen"
                    }
    `}
            >

                {/* Header */}
                <div className="h-14 flex items-center justify-between px-4 border-b border-border">
                    {!collapsed && (
                        <span className="font-semibold text-lg text-foreground">
                            Admin
                        </span>
                    )}

                    <div className="flex items-center gap-2">
                        {collapsed && (
                            <span className="hidden md:flex w-7 h-7 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-semibold">
                                A
                            </span>
                        )}

                        {/* Desktop toggle */}
                        <button
                            onClick={onToggle}
                            className="hidden md:inline-flex p-1 rounded text-muted-foreground hover:bg-accent/10"
                        >
                            {collapsed ? (
                                <ChevronRight className="w-5 h-5" />
                            ) : (
                                <ChevronLeft className="w-5 h-5" />
                            )}
                        </button>

                        {/* Mobile close */}
                        <button
                            onClick={onToggle}
                            className="md:hidden p-1 rounded text-muted-foreground hover:bg-accent/10"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-auto mt-2">
                    <ul className="px-2 space-y-1">
                        <Item
                            to="/admin/dashboard"
                            icon={<LayoutDashboard size={18} />}
                            label="Dashboard"
                            collapsed={collapsed}
                        />
                        <Item
                            to="/admin/products"
                            icon={<Package size={18} />}
                            label="Products"
                            collapsed={collapsed}
                        />
                        <Item
                            to="/admin/categories"
                            icon={<Tags size={18} />}
                            label="Categories"
                            collapsed={collapsed}
                        />
                        <Item
                            to="/admin/orders"
                            icon={<ShoppingCart size={18} />}
                            label="Orders"
                            collapsed={collapsed}
                        />

                        <Item
                            to="/admin/popups"
                            icon={<Megaphone size={18} />}
                            label="Popups"
                            collapsed={collapsed}
                        />

                        <Item
                            to="/admin/youtube"
                            icon={<Youtube size={18} />}
                            label="Youtube"
                            collapsed={collapsed}
                        />
                    </ul>
                </nav>

                {/* Footer / Logout */}
                <div className="p-3 border-t border-border">
                    <button
                        onClick={handleLogout}
                        className="w-full inline-flex items-center justify-center gap-2 py-2 rounded bg-red-500/10 text-red-600 text-sm hover:bg-red-500/20 transition"
                    >
                        <LogOut size={16} />
                        {!collapsed && "Logout"}
                    </button>
                </div>
            </aside>
        </>
    );
}

function Item({
    to,
    icon,
    label,
    collapsed,
}: {
    to: string;
    icon: React.ReactNode;
    label: string;
    collapsed: boolean;
}) {
    return (
        <li>
            <NavLink
                to={to}
                className={({ isActive }) =>
                    `
                    flex items-center
                    ${collapsed ? "justify-center" : "gap-3"}
                    px-3 py-2 rounded
                    text-foreground
                    hover:bg-accent/10
                    hover:text-accent
                    ${isActive
                        ? "bg-accent/15 text-accent font-medium"
                        : ""
                    }
                    `
                }
            >
                {icon}
                {!collapsed && <span>{label}</span>}
            </NavLink>
        </li>
    );
}
