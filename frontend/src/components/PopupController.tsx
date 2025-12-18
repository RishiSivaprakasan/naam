import { useEffect, useRef, useState } from "react";
import AdminPopup from "./AdminPopup";
import LeadPopup from "./Userpopup";
import { fetchActivePopup } from "@/lib/api";
import {
    shouldShowAdminPopup,
    shouldShowLeadPopup,
    markLeadPopupShown,
    markAdminPopupShown,
} from "@/lib/popupManager";

export default function PopupController() {
    const [adminPopup, setAdminPopup] = useState<any | null>(null);
    const [showAdmin, setShowAdmin] = useState(false);
    const [showLead, setShowLead] = useState(false);

    const POPUP_GAP_MS = 2000;
    const timeoutRef = useRef<number | null>(null);

    useEffect(() => {
        sessionStorage.removeItem("admin_popup_shown");
        sessionStorage.removeItem("lead_popup_shown");

        let mounted = true;

        async function loadPopup() {
            try {
                const popups = await fetchActivePopup();

                console.log("popup from api:", popups);

                if (!Array.isArray(popups) || popups.length === 0) return;

                const now = new Date();

                // Pick latest valid active popup
                const activePopup = popups.find((p) => {
                    if (!p.isActive) return false;
                    if (p.startDate && new Date(p.startDate) > now) return false;
                    if (p.endDate && new Date(p.endDate) < now) return false;
                    return true;
                });

                if (!activePopup) return;

                // ADMIN POPUP FIRST
                if (shouldShowAdminPopup()) {
                    if (!mounted) return;
                    setAdminPopup(activePopup);
                    setShowAdmin(true);
                    return;
                }

                // FALLBACK TO LEAD POPUP
                if (shouldShowLeadPopup()) {
                    if (!mounted) return;
                    setShowLead(true);
                }
            } catch (err) {
                console.error("Popup fetch failed:", err);
            }
        }

        loadPopup();

        return () => {
            mounted = false;
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    function handleAdminClose() {
        markAdminPopupShown();
        setShowAdmin(false);

        if (shouldShowLeadPopup()) {
            timeoutRef.current = window.setTimeout(() => {
                setShowLead(true);
            }, POPUP_GAP_MS);
        }
    }

    function handleLeadClose() {
        markLeadPopupShown();
        setShowLead(false);
    }

    return (
        <>
            {showAdmin && adminPopup && (
                <AdminPopup data={adminPopup} onClose={handleAdminClose} />
            )}

            {!showAdmin && showLead && (
                <LeadPopup onClose={handleLeadClose} />
            )}
        </>
    );
}
