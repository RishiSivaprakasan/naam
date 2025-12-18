import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { apiFetch, saveToken } from "../adminApi";
import { ArrowLeft } from "lucide-react";

export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();
    const location = useLocation();

    const redirectTo =
        (location.state as any)?.from?.pathname ?? "/admin/dashboard";

    async function submit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const res = await apiFetch("/api/auth/admin/login", {
                method: "POST",
                body: JSON.stringify({ email, password }),
            });

            const token = res?.token;
            if (!token) {
                setError("Invalid response: no token returned.");
                return;
            }

            saveToken(token);
            navigate(redirectTo, { replace: true });
        } catch (err: any) {
            setError(err?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-primary p-4">
            <form
                onSubmit={submit}
                className="w-full max-w-md rounded-lg border border-primary-foreground/10 bg-primary/95 p-6 shadow-lg"
            >
                <h2 className="text-2xl font-semibold mb-4 text-primary-foreground">
                    Admin Login
                </h2>

                {error && (
                    <div className="mb-3 text-sm text-red-400">
                        {error}
                    </div>
                )}

                {/* Email */}
                <label className="block mb-2 text-sm text-primary-foreground/80">
                    Email
                </label>
                <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2 mb-3 rounded border border-primary-foreground/20 bg-transparent text-primary-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                />

                {/* Password */}
                <label className="block mb-2 text-sm text-primary-foreground/80">
                    Password
                </label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-2 mb-4 rounded border border-primary-foreground/20 bg-transparent text-primary-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                />

                {/* Actions */}
                <div className="flex flex-col gap-3">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2 rounded bg-accent text-accent-foreground font-semibold transition-colors hover:bg-accent/90 disabled:opacity-60"
                    >
                        {loading ? "Signing in…" : "Sign in"}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        disabled={loading}
                        className="w-full inline-flex items-center justify-center gap-2 py-2 rounded border border-primary-foreground/20 text-primary-foreground/80 hover:bg-primary-foreground/5 transition disabled:opacity-60"
                    >
                        <ArrowLeft size={16} />
                        Back to Home
                    </button>
                </div>
            </form>
        </div>
    );
}
