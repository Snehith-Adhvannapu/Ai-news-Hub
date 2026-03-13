import { simplifiedResearch } from "@/data/mockData";
import { Copyleft as CopyRight, FileText, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ResearchPage() {
  return (
    <div className="space-y-8 pb-10 max-w-5xl mx-auto">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-white tracking-tight">Research Simplified</h1>
        <p className="text-slate-400">Complex AI papers broken down into easily digestible takeaways.</p>
      </div>

      <div className="mt-12 space-y-8">
        {[...simplifiedResearch, ...simplifiedResearch].map((paper, i) => (
          <Card key={`${paper.id}-${i}`} className="bg-slate-900 border-slate-800 text-slate-200">
            <CardHeader className="pb-4 border-b border-slate-800/50">
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-indigo-400 text-sm font-medium">
                    <FileText className="w-4 h-4" />
                    {paper.institution}
                  </div>
                  <CardTitle className="text-2xl text-white">{paper.title}</CardTitle>
                </div>
                <Badge variant="outline" className="border-indigo-500/20 text-indigo-400 bg-indigo-500/10">
                  New Paper
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div>
                <h4 className="font-semibold text-slate-300 mb-2 uppercase tracking-wide text-xs flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center text-xs">1</span> 
                  Simplified Explanation
                </h4>
                <p className="text-slate-300 leading-relaxed max-w-4xl pl-8">{paper.explanation}</p>
              </div>
              <div>
                <h4 className="font-semibold text-emerald-500/80 mb-2 uppercase tracking-wide text-xs flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-xs">2</span> 
                  Key Takeaway
                </h4>
                <p className="text-slate-400 leading-relaxed max-w-4xl pl-8">{paper.takeaway}</p>
              </div>
            </CardContent>
            <CardFooter className="bg-slate-950/50 border-t border-slate-800 py-4 justify-between">
              <span className="text-sm text-slate-500">Published 3 days ago</span>
              <Button variant="ghost" className="text-indigo-400 hover:text-indigo-300 hover:bg-slate-800">
                Read Abstract <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
