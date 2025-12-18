import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const prisma = new PrismaClient();

function loadJSON(filename) {
    const filePath = path.join(__dirname, "..", "seed-data", filename);
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

async function main() {
    console.log("Loading JSON files...");

    const categories = loadJSON("categories.json");
    const products = loadJSON("products.json");

    console.log("Cleaning database...");

    // 🔴 IMPORTANT: delete children first
    await prisma.orderItem?.deleteMany(); // only if table exists
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();

    console.log("Seeding categories...");
    await prisma.category.createMany({
        data: categories.map((c) => ({
            slug: c.id,                 // maps "mats" → slug
            name: c.name,
            description: c.description,
            imageUrl: c.image
        }))
    });

    console.log("Seeding products...");
    for (const product of products) {
        await prisma.product.create({
            data: {
                name: product.name,
                price: product.price,
                shortDescription: product.description,
                fullDescription: product.fullDescription ?? "",
                image: product.image,
                rating: product.rating,
                featured: product.featured ?? false,
                features: product.features ?? [],
                specifications: product.specifications ?? [],
                additionalDetails: product.additionalDetails ?? [],

                // ✅ Connect via UNIQUE field (slug), not name
                category: {
                    connect: {
                        slug: product.category === "Industrial Mats" ? "mats" : "hygiene"
                    }
                }
            }
        });
    }

    console.log("Seed completed successfully.");
}

main()
    .catch((err) => {
        console.error("Seed error:", err);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
