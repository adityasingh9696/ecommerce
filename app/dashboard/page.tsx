import { signOut } from "next-auth/react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { redirect } from "next/navigation";

export default async function CustomerDashboard() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/auth/signin");
    }

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">My Account</h1>
                {/* Logout needs to be a client component or form action, keep it simple for now or better yet, link to signout */}
                <form action={async () => {
                    'use server';
                    // We can't use next-auth signOut on server directly like this usually without client
                    // So we will just direct them to a client component for logout or use a simple message
                }}>
                    <Button variant="outline" disabled>Logged in as {session.user?.email}</Button>
                </form>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>No recent orders.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Profile</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>Name: {session.user?.name}</p>
                        <p>Email: {session.user?.email}</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
