import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-16 md:pt-24 lg:pt-32 pb-16">
            <div className="container px-4 mx-auto relative z-10">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                    <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary hover:bg-primary/20 mb-8">
                        <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                        AI Message Analysis Live
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 dark:from-white dark:via-gray-200 dark:to-gray-400">
                        Send the Perfect Reply.<br />
                        <span className="text-primary">Every Single Time.</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                        Stop overthinking your texts. Our AI analyzes intent, tone, and risk to craft the perfect response for dating, work, or conflict.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mb-12">
                        <Link href="/app" className="w-full sm:w-auto">
                            <Button size="lg" className="h-12 px-8 text-lg w-full sm:w-auto rounded-full shadow-lg hover:shadow-xl transition-all">
                                Analyze My Message <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href="#demo" className="w-full sm:w-auto">
                            <Button variant="outline" size="lg" className="h-12 px-8 text-lg w-full sm:w-auto rounded-full border-2">
                                View Demo
                            </Button>
                        </Link>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground items-center">
                        <span className="flex items-center"><CheckCircle2 className="mr-2 h-4 w-4 text-green-500" /> Instant Analysis</span>
                        <span className="flex items-center"><CheckCircle2 className="mr-2 h-4 w-4 text-green-500" /> 3 Tone Options</span>
                        <span className="flex items-center"><CheckCircle2 className="mr-2 h-4 w-4 text-green-500" /> Private & Secure</span>
                    </div>
                </div>
            </div>

            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-3xl opacity-50 animate-blob"></div>
                <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] rounded-full bg-pink-500/10 blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
            </div>
        </section>
    )
}
