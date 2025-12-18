import { useEffect, useState } from "react";
import type { Program } from "@/data/products";
import { fetchProgramsFromApi } from "@/lib/api";


const ProgramsSection = (): JSX.Element => {
    const [programs, setPrograms] = useState<Program[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function loadPrograms() {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchProgramsFromApi();
                if (!cancelled) {
                    setPrograms(Array.isArray(data) ? data : []);
                }
            } catch (err: any) {
                console.error("Failed to load programs:", err);
                if (!cancelled) {
                    setError(err?.message ?? "Failed to load programs");
                    setPrograms([]);
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        loadPrograms();
        return () => {
            cancelled = true;
        };
    }, []);


    return (
        <section className="py-20 lg:py-32 bg-secondary/30">
            <div className="container-section">
                <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold">
                        Our Programs
                    </span>
                    <h2 className="section-heading">
                        Safety <span className="gradient-text">Programs & Events</span>
                    </h2>
                    <p className="section-subheading">
                        Training and initiatives focused on building a safer industrial future.
                    </p>
                </div>

                {loading ? (
                    <div className="py-12 flex justify-center">Loading programs...</div>
                ) : error ? (
                    <div className="py-12 text-center text-sm text-destructive">{error}</div>
                ) : programs.length === 0 ? (
                    <div className="py-12 text-center text-sm text-muted-foreground">
                        No programs available.
                    </div>
                ) : (
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {programs.map((event) => (
                            <article
                                key={event.id}
                                className="group rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    {event.image ? (
                                        <img
                                            src={event.image}
                                            alt={event.title ?? "Program image"}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-muted-foreground/10 flex items-center justify-center text-sm text-muted-foreground">
                                            No image
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
                                </div>

                                <div className="p-6 flex flex-col gap-3 flex-1">
                                    <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-accent transition-colors">
                                        {event.title}
                                    </h3>

                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {event.description ?? ""}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default ProgramsSection;
