import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AccountPage() {
    return (
        <div className="container mx-auto py-10 px-4 max-w-2xl">
            <h1 className="text-3xl font-bold mb-6">Your Account</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Subscription Status</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">You are currently on the Free plan.</p>
                    {/* Details to be connected to Supabase/Stripe */}
                </CardContent>
            </Card>
        </div>
    )
}
