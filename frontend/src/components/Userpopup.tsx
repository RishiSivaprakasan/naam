import { useState } from "react";
import { X } from "lucide-react";

type LeadPopupProps = {
    onClose: () => void;
};

export default function LeadPopup({ onClose }: LeadPopupProps) {
    const [form, setForm] = useState({
        name: "",
        company: "",
        mobile: "",
        email: "",
        gst: "",
        location: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        localStorage.setItem("site_lead_info", JSON.stringify(form));
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[999] flex items-end sm:items-center justify-center">
            {/* Overlay */}
            <div
                onClick={onClose}
                className="absolute inset-0 bg-black/60"
            />

            {/* Modal */}
            <div
                className="
                relative w-full
                sm:max-w-lg md:max-w-xl
                bg-card border border-border
                rounded-t-3xl sm:rounded-3xl
                shadow-2xl
                p-4 sm:p-6
                max-h-[85vh]
                overflow-y-auto
                animate-in slide-in-from-bottom sm:zoom-in
                "
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
                >
                    <X size={20} />
                </button>

                {/* Header */}
                <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
                    Tell us about you
                </h2>
                <p className="mt-1 text-sm text-muted-foreground mb-4">
                    Share your details so we can serve you better
                </p>

                {/* Form */}
                <form onSubmit={submit} className="space-y-3 sm:space-y-4">
                    <input
                        name="name"
                        placeholder="Name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        className="w-full h-11 px-4 rounded-xl border border-border bg-background"
                    />

                    <input
                        name="company"
                        placeholder="Company Name"
                        required
                        value={form.company}
                        onChange={handleChange}
                        className="w-full h-11 px-4 rounded-xl border border-border bg-background"
                    />

                    <input
                        name="mobile"
                        placeholder="Mobile"
                        required
                        value={form.mobile}
                        onChange={handleChange}
                        className="w-full h-11 px-4 rounded-xl border border-border bg-background"
                    />

                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        className="w-full h-11 px-4 rounded-xl border border-border bg-background"
                    />

                    <input
                        name="gst"
                        placeholder="GST No (Optional)"
                        value={form.gst}
                        onChange={handleChange}
                        className="w-full h-11 px-4 rounded-xl border border-border bg-background"
                    />

                    <input
                        name="location"
                        placeholder="Location"
                        required
                        value={form.location}
                        onChange={handleChange}
                        className="w-full h-11 px-4 rounded-xl border border-border bg-background"
                    />

                    <button
                        type="submit"
                        className="w-full h-11 rounded-xl bg-accent text-accent-foreground font-semibold"
                    >
                        Continue
                    </button>
                </form>
            </div>
        </div>
    );
}
