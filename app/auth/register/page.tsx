'use client'

import { useActionState } from 'react'
import { registerCustomer } from '@/actions/auth'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from 'next/link'

const initialState = {
    error: '',
    success: false
}

export default function RegisterPage() {
    // @ts-expect-error useActionState types issue with server actions sometimes
    const [state, formAction] = useActionState(registerCustomer, initialState)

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
                    <CardTitle>Create Account</CardTitle>
                    <CardDescription>Enter your details to create a new account.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={formAction}>
                        <div className="grid w-full items-center gap-4">
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="name">Name</Label>
                                <Input id="name" name="name" placeholder="John Doe" required />
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" name="email" type="email" placeholder="john@example.com" required />
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" name="password" type="password" required />
                            </div>
                        </div>
                        {state.error && <p className="text-destructive text-sm mt-2">{state.error}</p>}
                        <Button className="w-full mt-4" type="submit">Sign Up</Button>
                    </form>
                    <div className="mt-4 text-center text-sm">
                        Already have an account? <Link href="/auth/signin" className="underline">Sign in</Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
