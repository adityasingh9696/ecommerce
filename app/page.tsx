import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 text-white">
      <h1 className="text-4xl font-bold mb-6">E-Commerce Admin Portal</h1>
      <p className="mb-8 text-lg">Manage your products, view dashboard, and more.</p>
      <div className="space-x-4">
        <Link href="/auth/signin">
          <Button variant="secondary" size="lg">Login to Admin</Button>
        </Link>
      </div>
    </div>
  );
}
