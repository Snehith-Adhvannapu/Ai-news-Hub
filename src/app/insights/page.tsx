import { weeklyInsights } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Zap } from "lucide-react";

export default function InsightsPage() {
  return (
    <div className="space-y-12 pb-10 max-w-4xl mx-auto">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white tracking-tight">Weekly AI Breakdown</h1>
        <p className="text-xl text-slate-400">The 5 most consequential developments in AI this week.</p>
        <div className="pt-2">
          <Badge className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20 px-3 py-1">
            Week of March 10 - March 16
          </Badge>
        </div>
      </div>

      <div className="space-y-10 mt-12">
        {weeklyInsights.map((insight) => (
          <div key={insight.rank} className="flex flex-col md:flex-row gap-6 items-start group">
            <div className="shrink-0 flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 text-3xl font-bold text-indigo-400 group-hover:scale-105 transition-transform">
              {insight.rank}
            </div>
            
            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{insight.title}</h3>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-xs bg-slate-900 border-slate-700 text-slate-300">
                    Why it matters
                  </Badge>
                  <span className="text-sm text-slate-500 hidden sm:inline">|</span>
                  <span className="text-sm text-indigo-400 flex items-center hidden sm:inline-flex">
                    <Zap className="w-3.5 h-3.5 mr-1" /> Related Concept Insight
                  </span>
                </div>
              </div>
              
              <Card className="bg-slate-900 border-slate-800 p-0 overflow-hidden">
                <CardContent className="p-0">
                  <div className="border-b border-slate-800/50 p-6 bg-slate-900">
                    <h4 className="font-semibold text-slate-300 mb-2 uppercase tracking-wide text-xs">Breakdown</h4>
                    <p className="text-slate-400 leading-relaxed">
                      {insight.summary} In deeper analysis, this development represents a significant shift because it enables autonomous systems to interpret ambiguous information without human intervention. 
                    </p>
                  </div>
                  <div className="p-6 bg-slate-950/30">
                    <h4 className="font-semibold text-amber-500/80 mb-2 uppercase tracking-wide text-xs">Why it matters</h4>
                    <p className="text-slate-400 leading-relaxed text-sm">
                      This could automate large portions of knowledge work and significantly reduce friction in multimodality pipelines. Companies adopting early will likely see measurable productivity gains.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
