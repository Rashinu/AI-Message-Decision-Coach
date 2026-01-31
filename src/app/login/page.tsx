"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(false)
    const [sent, setSent] = useState(false)

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        const supabase = createClient()
        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
        })

        if (error) {
            toast.error(error.message)
        } else {
            setSent(true)
            toast.success("Magic link sent! Check your email.")
        }
        setLoading(false)
    }

    return (
        <div className="flex items-center justify-center min-h-screen px-4 bg-muted/20">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Welcome Back</CardTitle>
                    <CardDescription>Enter your email to sign in or create an account</CardDescription>
                </CardHeader>
                <CardContent>
                    {!sent ? (
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <Button className="w-full" disabled={loading}>
                                {loading ? "Sending Link..." : "Send Magic Link"}
                            </Button>
                        </form>
                    ) : (
                        <div className="text-center space-y-4 py-4">
                            <div className="mb-4 text-green-500 font-medium">Check your inbox!</div>
                            <p className="text-sm text-muted-foreground">
                                We sent a magic link to <strong>{email}</strong>.<br />
                                Click it to log in instantly.
                            </p>
                            <Button variant="ghost" onClick={() => setSent(false)} className="mt-4">
                                Try a different email
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
