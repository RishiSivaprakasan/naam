import { useEffect, useState } from "react";
import { fetchYoutubeLinks } from "@/lib/api"

type YoutubeLink = {
    id: string;
    title: string;
    embedSrc: string;
};

export default function HomeVideos() {
    const [videos, setVideos] = useState<YoutubeLink[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchYoutubeLinks()
            .then(setVideos)
            .catch(() => setVideos([]))
            .finally(() => setLoading(false));
    }, []);

    if (loading || videos.length === 0) return null;

    return (
        <section className="mt-16 border-t border-border pt-12">
            <h2 className="text-2xl font-semibold mb-6 text-center">
                Product Videos
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {videos.map((v) => (
                    <div
                        key={v.id}
                        className="rounded-xl border border-border overflow-hidden bg-card"
                    >
                        <div className="aspect-video bg-black">
                            <iframe
                                src={v.embedSrc}
                                className="w-full h-full"
                                loading="lazy"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>

                        <div className="p-3 text-sm font-medium text-center">
                            {v.title}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
