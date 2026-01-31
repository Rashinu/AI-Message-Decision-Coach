"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"

export default function PricingPage() {
    const router = useRouter()
    const [loading, setLoading] = useState<string | null>(null)

    const handleCheckout = async (priceId: string) => {
        setLoading(priceId)
        try {
            const res = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ priceId }),
            })
            const data = await res.json()
            if (data.url) {
                window.location.href = data.url
            } else if (data.error === "Unauthorized") {
                router.push("/login")
            } else {
                alert("Something went wrong.")
            }
        } catch (error) {
            console.error(error)
            alert("Error starting checkout")
        } finally {
            setLoading(null)
        }
    }

    return (
        <div className="container mx-auto max-w-5xl py-16 px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight mb-4">Simple, Transparent Pricing</h1>
                <p className="text-xl text-muted-foreground">Stop overthinking. Start replying with confidence.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Free Tier */}
                <Card>
                    <CardHeader>
                        <CardTitle>Free</CardTitle>
                        <CardDescription>Try it out</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold mb-4">$0</div>
                        <ul className="space-y-2 text-sm">
                            <li>✓ 3 Message Analyses</li>
                            <li>✓ Basic Risk Score</li>
                            <li>✓ 3 Reply Suggestions</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full" disabled>Current Plan</Button>
                    </CardFooter>
                </Card>

                {/* Pro Tier */}
                <Card className="border-primary relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold rounded-bl">POPULAR</div>
                    <CardHeader>
                        <CardTitle>Pro Yearly</CardTitle>
                        <CardDescription>For active daters</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold mb-4">$99<span className="text-sm font-normal text-muted-foreground">/year</span></div>
                        <ul className="space-y-2 text-sm">
                            <li>✓ Unlimited Analyses</li>
                            <li>✓ Detailed Decisions</li>
                            <li>✓ Multiple Contexts</li>
                            <li>✓ 14-Day Free Trial</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button
                            className="w-full"
                            onClick={() => handleCheckout("prod_TtW0pV0HTFYJ38")} // TODO: Replace with real ID
                            disabled={loading === "prod_TtW0pV0HTFYJ38"}
                        >
                            {loading === "prod_TtW0pV0HTFYJ38" ? "Loading..." : "Start 14-Day Free Trial"}
                        </Button>
                    </CardFooter>
                </Card>

                {/* Premium Tier */}
                <Card>
                    <CardHeader>
                        <CardTitle>Premium</CardTitle>
                        <CardDescription>Maximum impact</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold mb-4">$149<span className="text-sm font-normal text-muted-foreground">/year</span></div>
                        <ul className="space-y-2 text-sm">
                            <li>✓ Everything in Pro</li>
                            <li>✓ Priority Processing</li>
                            <li>✓ Deeper Psychology Analysis</li>
                            <li>✓ 14-Day Free Trial</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button
                            className="w-full"
                            onClick={() => handleCheckout("prod_TtW3X5NuXVQ1Ri")} // TODO: Replace with real ID
                            disabled={loading === "prod_TtW3X5NuXVQ1Ri"}
                        >
                            {loading === "prod_TtW3X5NuXVQ1Ri" ? "Loading..." : "Start 14-Day Free Trial"}
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    )
}
