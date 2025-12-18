import { Edit, Trash2 } from "lucide-react";
import { Popup } from "@/admin/pages/Popup"
export default function PopupsTable({
    items,
    loading,
    onEdit,
    onDelete,
}: {
    items: Popup[];
    loading: boolean;
    onEdit: (item: Popup) => void;
    onDelete: (id: string) => void;
}) {
    if (loading) return <p>Loading...</p>;

    if (!items.length) {
        return <p className="text-muted-foreground">No popups found</p>;
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <thead>
                    <tr className="border-b">
                        <th className="text-left py-2">Title</th>
                        <th>Status</th>
                        <th>Date Range</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((p) => (
                        <tr key={p.id} className="border-b">
                            <td className="py-3">{p.title}</td>
                            <td className="text-center">
                                {p.isActive ? "Active" : "Disabled"}
                            </td>
                            <td className="text-center">
                                {new Date(p.startDate).toLocaleDateString()} –{" "}
                                {new Date(p.endDate).toLocaleDateString()}
                            </td>
                            <td className="text-right space-x-3">
                                <button onClick={() => onEdit(p)}>
                                    <Edit size={16} />
                                </button>
                                <button onClick={() => onDelete(p.id)}>
                                    <Trash2 size={16} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
