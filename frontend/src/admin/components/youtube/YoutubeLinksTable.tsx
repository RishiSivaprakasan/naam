import { Edit, Trash } from "lucide-react";
import { motion } from "framer-motion";
import { YoutubeLink } from "@/admin/pages/YoutubeLinks";

export default function YoutubeLinksTable({
    loading,
    items,
    onEdit,
    onDelete,
}: {
    loading: boolean;
    items: YoutubeLink[];
    onEdit: (item: YoutubeLink) => void;
    onDelete: (id: string) => void;
}) {
    return (
        <div className="rounded-2xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-muted/40 hidden md:table-header-group">
                        <tr>
                            <th className="px-4 py-3 w-12">#</th>
                            <th className="px-4 py-3 text-left">Title</th>
                            <th className="px-4 py-3 text-left">Video</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading && (
                            <tr>
                                <td
                                    colSpan={4}
                                    className="px-4 py-8 text-center text-muted-foreground"
                                >
                                    Loading videos...
                                </td>
                            </tr>
                        )}

                        {!loading && items.length === 0 && (
                            <tr>
                                <td
                                    colSpan={4}
                                    className="px-4 py-8 text-center text-muted-foreground"
                                >
                                    No videos found
                                </td>
                            </tr>
                        )}

                        {!loading &&
                            items.map((item, index) => (
                                <motion.tr
                                    key={item.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="border-t border-border hover:bg-muted/20 block md:table-row"
                                >
                                    {/* MOBILE VIEW */}
                                    <td className="px-4 py-3 md:hidden space-y-3">
                                        <p className="text-sm text-muted-foreground">
                                            #{index + 1}
                                        </p>

                                        <p className="font-medium">
                                            {item.title}
                                        </p>

                                        <div className="w-full h-[200px] overflow-hidden rounded-xl border bg-black">
                                            <iframe
                                                src={item.embedSrc}
                                                className="w-full h-full"
                                                loading="lazy"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            />
                                        </div>

                                        <div className="flex justify-end gap-2 pt-2">
                                            <button
                                                onClick={() => onEdit(item)}
                                                className="p-2 rounded hover:bg-muted"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => onDelete(item.id)}
                                                className="p-2 rounded text-destructive hover:bg-destructive/10"
                                            >
                                                <Trash size={16} />
                                            </button>
                                        </div>
                                    </td>

                                    {/* DESKTOP VIEW */}
                                    <td className="px-4 py-3 hidden md:table-cell text-muted-foreground">
                                        {index + 1}
                                    </td>

                                    <td className="px-4 py-3 hidden md:table-cell">
                                        {item.title}
                                    </td>

                                    <td className="px-4 py-3 hidden md:table-cell">
                                        <div className="w-[220px] h-[124px] overflow-hidden rounded-xl border bg-black">
                                            <iframe
                                                src={item.embedSrc}
                                                className="w-full h-full"
                                                loading="lazy"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            />
                                        </div>
                                    </td>

                                    <td className="px-4 py-3 hidden md:table-cell text-right">
                                        <div className="inline-flex gap-2">
                                            <button
                                                onClick={() => onEdit(item)}
                                                className="p-2 rounded hover:bg-muted"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button
                                                onClick={() => onDelete(item.id)}
                                                className="p-2 rounded text-destructive hover:bg-destructive/10"
                                            >
                                                <Trash size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
