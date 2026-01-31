"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

interface PaywallModalProps {
    isOpen: boolean
    onClose: () => void
}

export function PaywallModal({ isOpen, onClose }: PaywallModalProps) {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-center">Unlock Unlimited Insights</DialogTitle>
                    <DialogDescription className="text-center text-lg">
                        You've reached your free limit.
                    </DialogDescription>
                </DialogHeader>

                <div className="py-6">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Check className="h-4 w-4" />
                            </div>
                            <span className="font-medium">Unlimited Message Analyses</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Check className="h-4 w-4" />
                            </div>
                            <span className="font-medium">Relationship Trend Score</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Check className="h-4 w-4" />
                            </div>
                            <span className="font-medium">Priority Processing</span>
                        </div>
                    </div>
                </div>

                <DialogFooter className="flex-col sm:flex-col gap-2">
                    <Link href="/pricing" className="w-full">
                        <Button size="lg" className="w-full text-lg">Start 14-Day Free Trial</Button>
                    </Link>
                    <Button variant="ghost" onClick={onClose} className="w-full">Maybe Later</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
