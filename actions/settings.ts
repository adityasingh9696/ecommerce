'use server'

import { getDb } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getSettings() {
    try {
        const db = await getDb();
        return db.data.settings;
    } catch (error) {
        return null;
    }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function updateSettings(data: any) {
    try {
        const db = await getDb();
        db.data.settings = { ...db.data.settings, ...data };
        await db.write();
        revalidatePath('/admin');
        return { success: true };
    } catch (error) {
        return { error: "Failed to update settings" };
    }
}
