interface Props {
    id: string;
    imageUrl: string;
    name: string;
    category: string;
}

const ProductGallery = ({ id, imageUrl, name, category }: Props) => (
    <div className="relative">
        <div className="aspect-square rounded-2xl overflow-hidden bg-secondary">
            <img
                src={imageUrl}
                alt={name}
                className="w-full h-full object-cover"
            />
        </div>
        <div className="absolute top-6 left-6">
            <span className="px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-semibold shadow-lg">
                {category}
            </span>
        </div>
    </div>
);

export default ProductGallery;