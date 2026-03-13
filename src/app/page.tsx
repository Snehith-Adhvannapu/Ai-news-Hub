import { NewsCard } from "@/components/NewsCard";
import { InsightCard, ConceptCard, TopicTag } from "@/components/Cards";
import { latestNews, weeklyInsights, dailyConcept, trendingTopics } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="space-y-16 pb-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/50 p-10 lg:p-16 text-center lg:text-left flex flex-col lg:flex-row items-center gap-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/10 opacity-50"></div>
        <div className="relative z-10 flex-1 space-y-6">
          <Badge className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20 mb-4 px-3 py-1 text-sm inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> AI News Hub
          </Badge>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
            Stay Ahead <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              in AI
            </span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto lg:mx-0">
            Daily AI news, simple explanations, and weekly insights tailored for curious minds. No hype, just facts.
          </p>
          <div className="flex items-center justify-center lg:justify-start gap-4 pt-4">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8">
              Explore News
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white">
              Start Learning AI
            </Button>
          </div>
        </div>
        <div className="relative z-10 w-full max-w-sm lg:w-1/3">
          <ConceptCard 
            title={dailyConcept.title} 
            explanation={dailyConcept.explanation} 
          />
        </div>
      </section>

      {/* Trending Topics */}
      <section className="space-y-5">
        <h2 className="text-xl font-semibold text-white tracking-tight">Trending AI Topics</h2>
        <div className="flex flex-wrap gap-2">
          {trendingTopics.map(topic => (
            <TopicTag key={topic} topic={topic} />
          ))}
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        
        {/* Latest News */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white tracking-tight">Latest AI News</h2>
            <Link href="/news" className="text-sm font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4 w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {latestNews.slice(0, 4).map(news => (
              <NewsCard key={news.id} {...news} />
            ))}
          </div>
        </div>

        {/* Weekly Insights */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white tracking-tight">Weekly Breakdown</h2>
          </div>
          <div className="flex flex-col gap-4">
            {weeklyInsights.slice(0, 5).map(insight => (
              <InsightCard key={insight.rank} {...insight} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

