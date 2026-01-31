"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle2, Copy, Clock, ThumbsUp, ThumbsDown, StopCircle } from "lucide-react"

// Types matching the API response
type Analysis = {
  tone: string;
  intent: string;
  risk_score: number;
  explanation: string;
};

type Decision = {
  action: 'REPLY_NOW' | 'WAIT' | 'DO_NOT_REPLY';
  recommended_wait_minutes: number;
  explanation: string[];
};

type Replies = {
  cool: string;
  direct: string;
  flirty: string;
};

import { useRouter } from "next/navigation"
import { PaywallModal } from "@/components/paywall-modal"

export default function App() {
  const router = useRouter()
  const [message, setMessage] = useState("")
  const [context, setContext] = useState("dating")
  const [loading, setLoading] = useState(false)

  const [showPaywall, setShowPaywall] = useState(false)

  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [decision, setDecision] = useState<Decision | null>(null)
  const [replies, setReplies] = useState<Replies | null>(null)

  const handleAnalyze = async () => {
    if (!message) return;
    setLoading(true);
    setAnalysis(null);
    setDecision(null);
    setReplies(null);

    try {
      // 1. Get Analysis & Decision
      const analysisRes = await fetch('/api/analyze', {
        method: 'POST',
        body: JSON.stringify({ message, context }),
      });
      const analysisData = await analysisRes.json();

      if (analysisRes.status === 401) {
        router.push('/login');
        return;
      }

      if (analysisRes.status === 403 && analysisData.code === 'limit_reached') {
        setShowPaywall(true);
        return;
      }

      if (analysisData.error) throw new Error(analysisData.error);

      setAnalysis(analysisData.analysis);
      setDecision(analysisData.decision);

      // 2. Get Replies (if not DO_NOT_REPLY, or maybe always?)
      // We'll fetch replies always for now to give options
      const repliesRes = await fetch('/api/replies', {
        method: 'POST',
        body: JSON.stringify({
          message,
          context,
          analysis: analysisData.analysis
        }),
      });
      const repliesData = await repliesRes.json();
      setReplies(repliesData);

    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Could add toast here
  };

  const getDecisionBadge = (action: string) => {
    switch (action) {
      case 'REPLY_NOW': return <Badge className="bg-green-500 hover:bg-green-600"><CheckCircle2 className="w-4 h-4 mr-1" /> Reply Now</Badge>;
      case 'WAIT': return <Badge className="bg-yellow-500 hover:bg-yellow-600"><Clock className="w-4 h-4 mr-1" /> Wait a bit</Badge>;
      case 'DO_NOT_REPLY': return <Badge className="bg-red-500 hover:bg-red-600"><StopCircle className="w-4 h-4 mr-1" /> Do Not Reply</Badge>;
      default: return null;
    }
  };

  return (
    <div className="container mx-auto max-w-4xl py-10 px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* INPUT SECTION */}
        <div className="space-y-6">
          <div className="text-left">
            <h1 className="text-3xl font-bold tracking-tight">Message Analysis</h1>
            <p className="text-muted-foreground mt-2">Paste the message you received to get expert advice.</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Input</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="context">Context</Label>
                <Select value={context} onValueChange={setContext}>
                  <SelectTrigger id="context">
                    <SelectValue placeholder="Select context" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dating">Dating (Early stage)</SelectItem>
                    <SelectItem value="couple">Relationship / Couple</SelectItem>
                    <SelectItem value="conflict">Conflict / Argument</SelectItem>
                    <SelectItem value="ghosted">Ghosted / No Reply</SelectItem>
                    <SelectItem value="work">Work / Professional</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">The Message They Sent</Label>
                <Textarea
                  id="message"
                  placeholder="Paste their message here..."
                  className="min-h-[150px] text-base"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={handleAnalyze}
                disabled={loading || !message}
              >
                {loading ? "Analyzing..." : "Analyze & Decide"}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* RESULTS SECTION */}
        <div className="space-y-6">
          {!analysis && !loading && (
            <div className="h-full flex items-center justify-center p-8 border-2 border-dashed rounded-lg text-muted-foreground bg-muted/20">
              <div className="text-center">
                <p>Results will appear here</p>
              </div>
            </div>
          )}

          {loading && (
            <div className="h-full flex flex-col items-center justify-center p-8 space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              <p className="text-muted-foreground animate-pulse">Consulting the oracle...</p>
            </div>
          )}

          {analysis && decision && (
            <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">

              {/* CORE DECISION CARD */}
              <Card className="border-2 border-primary/20 shadow-lg">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl">Recommendation</CardTitle>
                      <div className="mt-2 flex items-center gap-2">
                        {getDecisionBadge(decision.action)}
                        {decision.recommended_wait_minutes > 0 && (
                          <span className="text-sm font-medium text-muted-foreground">
                            Wait ~{decision.recommended_wait_minutes} mins
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold p-2 bg-muted rounded-lg">
                        {analysis.risk_score}<span className="text-xs font-normal text-muted-foreground">/100</span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1 text-center">Risk Score</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-muted/50 p-3 rounded-md mb-4 text-sm">
                    <p className="font-semibold text-foreground mb-1">Analysis:</p>
                    <p className="text-muted-foreground mb-2">{analysis.explanation}</p>
                    <div className="flex gap-2">
                      <Badge variant="outline">{analysis.tone} tone</Badge>
                      <Badge variant="outline">{analysis.intent} intent</Badge>
                    </div>
                  </div>

                  <ul className="space-y-1 text-sm">
                    {decision.explanation.map((reason, i) => (
                      <li key={i} className="flex items-start">
                        <AlertCircle className="w-4 h-4 mr-2 mt-0.5 text-primary shrink-0" />
                        {reason}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* REPLIES */}
              {replies && (
                <div className="grid gap-4">
                  <h3 className="font-semibold text-lg">Recommended Replies</h3>

                  <Card className="hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => copyToClipboard(replies.cool)}>
                    <CardHeader className="p-4 pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground flex justify-between">
                        Cool / Relaxed
                        <Copy className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <p className="text-lg">{replies.cool}</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => copyToClipboard(replies.direct)}>
                    <CardHeader className="p-4 pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground flex justify-between">
                        Direct
                        <Copy className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <p className="text-lg">{replies.direct}</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => copyToClipboard(replies.flirty)}>
                    <CardHeader className="p-4 pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground flex justify-between">
                        {context === 'work' ? "Professional" : "Flirty / Playful"}
                        <Copy className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <p className="text-lg">{replies.flirty}</p>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <PaywallModal isOpen={showPaywall} onClose={() => setShowPaywall(false)} />
    </div>
  )
}
