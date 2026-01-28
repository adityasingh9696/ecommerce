'use client'

import { useActionState } from 'react'
import { registerAdmin } from '@/actions/auth'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useParams } from 'next/navigation'

const initialState = {
    error: '',
    success: false
}

export default function OnboardingPage() {
    const params = useParams()
    const secret = params.secret as string
    // @ts-expect-error useActionState types issue with server actions sometimes
    const [state, formAction] = useActionState(registerAdmin, initialState)

    if (state.success) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-zinc-950">
                <Card className="w-[450px]">
                    <CardHeader>
                        <CardTitle>Registration Successful</CardTitle>
                        <CardDescription>
                            Account created successfully. You can now <a href="/auth/signin" className="text-primary underline">Sign In</a>.
                        </CardDescription>
                    </CardHeader>
                </Card>
            </div>
        )
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-zinc-950">
            <Card className="w-[450px]">
                <CardHeader>
                    <CardTitle>Admin Setup</CardTitle>
                    <CardDescription>Create your admin account using the secure token.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={formAction}>
                        <input type="hidden" name="secret" value={secret} />
                        <div className="grid w-full items-center gap-4">
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="name">Name</Label>
                                <Input id="name" name="name" placeholder="Admin Name" required />
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" name="email" type="email" placeholder="admin@example.com" required />
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" name="password" type="password" required />
                            </div>
                        </div>
                        {state.error && <p className="text-destructive text-sm mt-2">{state.error}</p>}
                        <Button className="w-full mt-4" type="submit">Create Admin</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
