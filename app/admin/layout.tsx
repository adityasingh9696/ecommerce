import { Sidebar } from "@/components/admin/sidebar"
import { Header } from "@/components/admin/header"

export const dynamic = 'force-dynamic';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen overflow-hidden bg-gray-100 dark:bg-zinc-950">
            <div className="hidden md:flex h-full">
                <Sidebar />
            </div>
            <div className="flex flex-col flex-1 overflow-hidden">
                <Header />
                <main className="flex-1 overflow-y-auto p-8">
                    {children}
                </main>
            </div>
        </div>
    )
}
