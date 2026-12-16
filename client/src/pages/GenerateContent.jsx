import Navbar from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Check, Copy, FileText, Film, Play, Sparkles } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../../api";

const tools = [
  { title: "Blog Generator", icon: FileText, id: "BLOG" },
  { title: "YouTube Description", icon: Play, id: "YOUTUBE_DESCRIPTION" },
  { title: "Social Captions", icon: Film, id: "SOCIAL_CAPTION" },
];
const GenerateContent = ({ onLogout }) => {
  const [searchParams] = useSearchParams();
  const [type, setType] = useState(searchParams.get("type") || "BLOG");
  const [topic, setTopic] = useState("");
  const [keywords, setKeywords] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [generatedContent, setGeneratedContent] = useState(null);
  const [copied, setCopied] = useState(false);

  const handelGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    setGeneratedContent(null);
    try {
      const result = await api.post("/api/content/generate", {
        topic: topic.trim(),
        type,
        keywords: keywords.trim(),
        instructions: instructions.trim(),
      });
      setGeneratedContent(result.data.content);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setError(error.response?.data?.message || "Content generate Error");
      setLoading(false);
    }
  };

  const copyContent = async () => {
    if (!generatedContent) return;
    await navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="min-h-screen bg-background">
      <Navbar setUser={onLogout} />

      <main className="mx-auto max-w-3xl space-y-6 p-4 py-8 sm:p-6">
        <div className="flex flex-wrap gap-2">
          {tools.map(({ title, id, icon: Icon }) => (
            <Button
              key={id}
              type="button"
              variant={type === id ? "default" : "outline"}
              onClick={() => setType(id)}
              className="gap-2">
              {title}
            </Button>
          ))}
        </div>
        <Card>
          <CardContent className="space-y-5 p-5 sm:p-6">
            <form onSubmit={handelGenerate} className="space-y-5">
              <div className="space-y-3">
                <Label htmlFor="topic" className="text-sm font-medium">
                  Topic
                </Label>
                <Input
                  id="topic"
                  placeholder="Enter your content topic..."
                  required
                  onChange={(e) => setTopic(e.target.value)}
                  value={topic}
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="keywords" className="text-sm font-medium">
                  Keywords (optional)
                </Label>
                <Input
                  onChange={(e) => setKeywords(e.target.value)}
                  value={keywords}
                  id="keywords"
                  placeholder="React, Javascripts, web development..."
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="instructions" className="text-sm font-medium">
                  Instructions (optional)
                </Label>
                <Textarea
                  onChange={(e) => setInstructions(e.target.value)}
                  value={instructions}
                  id="instructions"
                  placeholder="Tone, audience, length, or other requirements..."
                />
              </div>

              {error && <p className="text-sm text-destructive">{error}</p>}

              <Button
                type="submit"
                disabled={loading || !topic.trim()}
                className="w-full gap-2">
                <Sparkles size={16} />
                {loading ? "Generating..." : "Generate Content"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {generatedContent && (
          <Card>
            <CardContent className="space-y-4 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h1 className="font-semibold">Generated Content</h1>
                <Button
                  onClick={copyContent}
                  size="sm"
                  variant="outline"
                  className="gap-2">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? "Copied" : "Copy"}
                </Button>
              </div>
              <div className="whitespace-pre-wrap break-words text-sm leading-7">
                {generatedContent}
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default GenerateContent;
