import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET || "changeme";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

export const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({ error: "Email and password required" });

        const admin = await prisma.admin.findUnique({ where: { email } });
        if (!admin)
            return res.status(401).json({ error: "Invalid credentials" });

        const ok = await bcrypt.compare(password, admin.password);
        if (!ok)
            return res.status(401).json({ error: "Invalid credentials" });

        const payload = { id: admin.id, email: admin.email, role: admin.role };
        const token = jwt.sign(payload, JWT_SECRET, {
            expiresIn: JWT_EXPIRES_IN,
        });

        return res.json({
            token,
            admin: { id: admin.id, email: admin.email, name: admin.name },
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
    }
};

export const getAdminMe = async (req, res) => {
    try {
        const admin = await prisma.admin.findUnique({
            where: { id: req.admin.id },
        });
        if (!admin)
            return res.status(404).json({ error: "Not found" });

        return res.json({
            id: admin.id,
            email: admin.email,
            name: admin.name,
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
    }
};
