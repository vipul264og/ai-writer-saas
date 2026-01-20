"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, Loader2 } from "lucide-react"

export default function AIWriter() {
  const [prompt, setPrompt] = useState("")
  const [output, setOutput] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState("")

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    setOutput("")
    setError("")

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ prompt }),
        }
      )

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data?.error || "Failed to generate")
      }

      setOutput(data.result)
    } catch (err: any) {
      setError(err.message || "Something went wrong")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-16">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center justify-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            Powered by AI
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            AI Writer
          </h1>
          <p className="mt-3 text-muted-foreground">
            Transform your ideas into polished content in seconds
          </p>
        </div>

        {/* Input */}
        <div className="space-y-4">
          <Textarea
            placeholder="Enter your prompt here..."
            className="min-h-[160px] resize-none text-base"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <Button
            className="w-full"
            size="lg"
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate
              </>
            )}
          </Button>
        </div>

        {/* Error */}
        {error && (
          <p className="mt-4 text-center text-sm text-red-500">{error}</p>
        )}

        {/* Output */}
        {output && (
          <Card className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Sparkles className="h-5 w-5 text-primary" />
                Generated Output
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap leading-relaxed text-muted-foreground">
                {output}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  )
}
