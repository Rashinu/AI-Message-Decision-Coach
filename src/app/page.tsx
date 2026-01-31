import { Hero } from "@/components/marketing/hero"
import { BentoGrid } from "@/components/marketing/bento-grid"
import { Pricing } from "@/components/marketing/pricing"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="font-bold text-xl flex items-center gap-2">
                        <span className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">D</span>
                        DecisionCoach
                    </div>
                    <nav className="flex items-center gap-6">
                        <Link href="#pricing" className="text-sm font-medium hover:text-primary transition-colors hidden sm:block">Pricing</Link>
                        <Link href="/app">
                            <Button size="sm" className="rounded-full">Go to App</Button>
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="flex-1 pt-16">
                <Hero />
                <BentoGrid />
                <Pricing />
            </main>

            <footer className="py-12 border-t bg-muted/20">
                <div className="container mx-auto px-4 text-center">
                    <div className="flex justify-center gap-8 mb-8 text-sm text-muted-foreground">
                        <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
                        <Link href="#" className="hover:text-primary">Contact</Link>
                    </div>
                    <p className="text-muted-foreground text-sm">&copy; {new Date().getFullYear()} AI Message Decision Coach.</p>
                </div>
            </footer>
        </div>
    )
}
