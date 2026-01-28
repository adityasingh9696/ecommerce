'use server'

import { getDb } from "@/lib/db";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from 'uuid';

export async function registerAdmin(prevState: any, formData: FormData) {
    const secret = formData.get('secret') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const name = formData.get('name') as string;

    if (secret !== process.env.ADMIN_REGISTRATION_SECRET) {
        return { error: "Invalid registration secret." };
    }

    if (!email || !password) {
        return { error: "Email and password are required." };
    }

    try {
        const db = await getDb();

        // Check if user exists
        const existingUser = db.data.users.find((u: any) => u.email === email);
        if (existingUser) {
            return { error: "User already exists." };
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: uuidv4(),
            email,
            password: hashedPassword,
            name,
            role: 'admin',
            createdAt: new Date().toISOString()
        };

        db.data.users.push(newUser);
        await db.write();

        return { success: true };
    } catch (error) {
        console.error(error);
        return { error: "Registration failed." };
    }
}

export async function registerCustomer(prevState: any, formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const name = formData.get('name') as string;

    if (!email || !password) {
        return { error: "Email and password are required." };
    }

    try {
        const db = await getDb();

        // Check if user exists
        const existingUser = db.data.users.find((u: any) => u.email === email);
        if (existingUser) {
            return { error: "User already exists." };
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: uuidv4(),
            email,
            password: hashedPassword,
            name,
            role: 'customer',
            createdAt: new Date().toISOString()
        };

        db.data.users.push(newUser);
        await db.write();

        return { success: true };
    } catch (error) {
        console.error(error);
        return { error: "Registration failed." };
    }
}
