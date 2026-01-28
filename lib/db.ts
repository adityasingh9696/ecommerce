import { JSONFilePreset } from 'lowdb/node'
import bcrypt from 'bcryptjs'

// Default Admin User
const defaultPasswordHash = bcrypt.hashSync('password123', 10);

const defaultData = {
    users: [
        {
            id: 'admin-1',
            email: 'admin@example.com',
            password: defaultPasswordHash,
            name: 'Admin User',
            role: 'admin',
            createdAt: new Date().toISOString(),
        }
    ],
    products: [],
    settings: {
        storeName: 'E-Commerce Store',
        currency: 'USD'
    }
}

// Singleton pattern for DB
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let dbInstance: any = null;

export async function getDb() {
    if (!dbInstance) {
        dbInstance = await JSONFilePreset('db.json', defaultData)
        await dbInstance.read()
        if (!dbInstance.data.settings) {
            dbInstance.data.settings = defaultData.settings
            await dbInstance.write()
        }
    }
    return dbInstance;
}
