const ADMIN_POPUP_KEY = "admin_popup_shown";
const LEAD_POPUP_KEY = "lead_popup_shown";

export function shouldShowAdminPopup(): boolean {
    return !sessionStorage.getItem(ADMIN_POPUP_KEY);
}

export function markAdminPopupShown() {
    sessionStorage.setItem(ADMIN_POPUP_KEY, "true");
}

export function shouldShowLeadPopup(): boolean {
    return !sessionStorage.getItem(LEAD_POPUP_KEY);
}

export function markLeadPopupShown() {
    sessionStorage.setItem(LEAD_POPUP_KEY, "true");
}
