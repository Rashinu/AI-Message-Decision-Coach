import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const tiers = [
    {
        name: "Free",
        price: "$0",
        description: "For the occasional overthinker",
        features: ["3 Message Analyses", "Basic Risk Score", "3 Reply Suggestions"],
        cta: "Start for Free",
        popular: false,
    },
    {
        name: "Pro Yearly",
        price: "$99",
        period: "/year",
        description: "For activedaters & professionals",
        features: ["Unlimited Analyses", "Detailed Explainers", "Context Switching", "14-Day Free Trial"],
        cta: "Start Free Trial",
        popular: true,
    },
    {
        name: "Premium",
        price: "$149",
        period: "/year",
        description: "Maximum relationship insights",
        features: ["Everything in Pro", "Priority Processing", "Deep Psychology Report", "14-Day Free Trial"],
        cta: "Start Free Trial",
        popular: false,
    },
]

export function Pricing() {
    return (
        <section className="py-24" id="pricing">
            <div className="container px-4 mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
                    <p className="text-xl text-muted-foreground">Invest in your peace of mind.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {tiers.map((tier) => (
                        <div key={tier.name} className={`relative rounded-3xl p-8 border bg-card shadow-sm flex flex-col ${tier.popular ? "border-primary shadow-lg scale-105" : "border-border"}`}>
                            {tier.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-xl font-semibold mb-2">{tier.name}</h3>
                                <p className="text-sm text-muted-foreground">{tier.description}</p>
                            </div>

                            <div className="mb-8">
                                <span className="text-4xl font-bold">{tier.price}</span>
                                {tier.period && <span className="text-muted-foreground">{tier.period}</span>}
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex items-center text-sm">
                                        <Check className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Button variant={tier.popular ? "default" : "outline"} className={`w-full rounded-full py-6 ${tier.popular ? "shadow-lg" : ""}`}>
                                {tier.cta}
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
