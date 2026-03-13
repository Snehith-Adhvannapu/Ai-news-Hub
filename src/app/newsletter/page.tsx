import { Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

export default function NewsletterPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-10rem)] pb-10">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <div className="space-y-8">
          <div className="inline-block p-3 bg-indigo-500/10 rounded-2xl mb-2 text-indigo-400">
            <Mail className="w-8 h-8" />
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1]">
            Get AI Insights <br /> in Your Inbox.
          </h1>
          <p className="text-lg text-slate-400">
            Join 50,000+ researchers, engineers, and founders getting our weekly breakdown of what actually matters in AI.
          </p>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input 
                placeholder="Enter your email address" 
                className="bg-slate-900 border-slate-700 h-12 text-base text-slate-200 focus-visible:ring-indigo-500 rounded-xl"
              />
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 h-12 px-8 rounded-xl font-medium shrink-0">
                Subscribe
              </Button>
            </div>
            <p className="text-sm text-slate-500">
              No spam. Unsubscribe at any time.
            </p>
          </div>
        </div>

        <Card className="bg-slate-900 border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-t-xl"></div>
          <CardContent className="p-8 space-y-8">
            <div className="space-y-2">
              <h3 className="text-sm uppercase tracking-wider font-semibold text-slate-500 mb-4">What's inside</h3>
              
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800/50">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <div>
                  <h4 className="font-semibold text-white mb-1">Daily AI News</h4>
                  <p className="text-sm text-slate-400">The most important developments happening every day.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800/50">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <div>
                  <h4 className="font-semibold text-white mb-1">Top 5 Weekly Insights</h4>
                  <p className="text-sm text-slate-400">Deep dives into the week's biggest stories and their ripple effects.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800/50">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-1 shrink-0" />
                <div>
                  <h4 className="font-semibold text-white mb-1">AI Tool of the Week</h4>
                  <p className="text-sm text-slate-400">Discover new tools to power your personal or professional workflows.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
      </div>
    </div>
  );
}
