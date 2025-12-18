import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { meAdmin, clearToken, getToken } from "../adminApi";

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
    const location = useLocation();
    const [status, setStatus] = useState<"checking" | "ok" | "fail">("checking");

    useEffect(() => {
        let active = true;

        async function verify() {
            const token = getToken();
            if (!token) {
                setStatus("fail");
                return;
            }

            try {
                await meAdmin();
                if (active) setStatus("ok");
            } catch {
                clearToken();
                if (active) setStatus("fail");
            }
        }

        verify();
        return () => {
            active = false;
        };
    }, []);

    if (status === "checking") {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Checking authentication…
            </div>
        );
    }

    if (status === "fail") {
        return <Navigate to="/admin/login" replace state={{ from: location }} />;
    }

    return children;
}
