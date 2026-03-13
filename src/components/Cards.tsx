import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Zap, Target, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function InsightCard({ rank, title, summary, impact }: { rank: number, title: string, summary: string, impact: string }) {
  const impactColors = {
    High: "bg-rose-500/10 text-rose-500 border-rose-500/20",
    Medium: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    Low: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  };

  return (
    <Card className="bg-slate-900 border-slate-800 text-slate-200 transition-colors hover:border-slate-700 flex">
      <div className="w-16 flex items-center justify-center border-r border-slate-800 bg-slate-950/50">
        <span className="text-3xl font-bold text-slate-700">#{rank}</span>
      </div>
      <div className="flex-1 p-5">
        <div className="flex justify-between items-start gap-4 mb-3">
          <h3 className="text-lg font-semibold text-white tracking-tight">{title}</h3>
          <Badge variant="outline" className={cn("shrink-0", impactColors[impact as keyof typeof impactColors])}>
            {impact} Impact
          </Badge>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed mb-4">{summary}</p>
        <Button variant="link" className="p-0 h-auto text-indigo-400 hover:text-indigo-300">
          Read breakdown <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </Card>
  );
}

export function ConceptCard({ title, explanation, difficulty }: { title: string, explanation: string, difficulty?: string }) {
  return (
    <Card className="bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700 transition-colors h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-4">
          <CardTitle className="text-xl flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            {title}
          </CardTitle>
          {difficulty && (
            <Badge variant="secondary" className="bg-slate-800 text-slate-300 pointer-events-none">
              {difficulty}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-slate-400 text-sm leading-relaxed">{explanation}</p>
      </CardContent>
      <CardFooter>
        <Button className="w-full bg-slate-800 hover:bg-slate-700 text-white" variant="secondary">
          Learn More
        </Button>
      </CardFooter>
    </Card>
  );
}

export function ToolCard({ name, category, description, logo }: { name: string, category: string, description: string, logo: string }) {
  return (
    <Card className="bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700 transition-colors p-5 flex flex-col h-full gap-4">
      <div className="flex items-center gap-4">
        <img src={logo} alt={name} className="w-12 h-12 rounded-xl object-cover" />
        <div>
          <h4 className="font-semibold text-lg text-white">{name}</h4>
          <Badge variant="outline" className="text-xs text-slate-500 border-slate-700">{category}</Badge>
        </div>
      </div>
      <p className="text-sm text-slate-400 flex-1">{description}</p>
      <Button variant="outline" className="w-full border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">
        Visit Tool <ExternalLink className="w-4 h-4 ml-2" />
      </Button>
    </Card>
  );
}

export function TopicTag({ topic }: { topic: string }) {
  return (
    <Button variant="outline" className="rounded-full bg-slate-900 border-slate-800 text-slate-300 hover:bg-indigo-500/10 hover:text-indigo-400 hover:border-indigo-500/50 transition-colors">
      <Target className="w-3.5 h-3.5 mr-2 opacity-70" /> {topic}
    </Button>
  );
}

