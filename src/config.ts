import dotenv from "dotenv";
dotenv.config();

if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET not set");

if (!process.env.ADMIN_SECRET) throw new Error("ADMIN_SECRET is not set");

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");

export const PORT = Number(process.env.PORT || 5000);

export const JWT_SECRET = process.env.PORT || 5000;

export const ADMIN_SECRET = process.env.ADMIN_SECRET || "";
