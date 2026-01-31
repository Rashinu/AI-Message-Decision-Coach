import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Zap, Heart, MessageSquare } from "lucide-react"

const features = [
    {
        title: "Instant Tone Analysis",
        description: "Understand the hidden meaning behind their text instantly using advanced NLP.",
        icon: Zap,
        className: "md:col-span-2",
    },
    {
        title: "Risk Assessment",
        description: "Get a clear 0-100 score on how risky it is to double text or reply now.",
        icon: Shield,
        className: "",
    },
    {
        title: "Relationship Coach",
        description: "Expert advice for dating, couples, and professional contexts.",
        icon: Heart,
        className: "",
    },
    {
        title: "3 Reply Styles",
        description: "Choose from Cool, Direct, or Flirty responses tailored to the situation.",
        icon: MessageSquare,
        className: "md:col-span-2",
    },
]

export function BentoGrid() {
    return (
        <section className="py-24 bg-muted/30">
            <div className="container px-4 mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Everything you need to <span className="text-primary">reply with confidence</span></h2>
                    <p className="text-xl text-muted-foreground">Comprehensive analysis in a simple dashboard.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <Card key={index} className={`overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 ${feature.className}`}>
                            <CardHeader>
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-primary">
                                    <feature.icon className="h-6 w-6" />
                                </div>
                                <CardTitle className="text-xl">{feature.title}</CardTitle>
                                <CardDescription className="text-base">{feature.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {/* Visual placeholder for bento content */}
                                <div className="h-24 bg-gradient-to-br from-muted to-background rounded-lg opacity-50"></div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
