import { latestNews } from "@/data/mockData";
import { NewsCard } from "@/components/NewsCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";

export default function NewsPage() {
  const categories = ["All", "AI Research", "AI Tools", "AI Startups", "Robotics", "AI Policy"];

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Latest AI News</h1>
        <p className="text-slate-400">Stay updated with the frontiers of artificial intelligence.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <Input 
            placeholder="Search AI news..." 
            className="pl-10 bg-slate-900 border-slate-800 text-slate-200 focus-visible:ring-1 focus-visible:ring-indigo-500 rounded-lg h-10 w-full"
          />
        </div>
        <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-1 overflow-x-auto hide-scrollbar">
          {categories.map((item, idx) => (
            <Button 
              key={item} 
              variant="ghost" 
              className={`text-sm h-8 px-4 whitespace-nowrap ${idx === 0 ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white"}`}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* We just duplicate the news array to show infinite scroll illusion for prototype */}
        {[...latestNews, ...latestNews, ...latestNews].map((news, i) => (
          <NewsCard key={`${news.id}-${i}`} {...news} />
        ))}
      </div>

      <div className="flex justify-center pt-8">
        <Button variant="outline" className="border-slate-800 text-slate-300 bg-slate-900 hover:bg-slate-800 hover:text-white rounded-full px-8">
          Load More News
        </Button>
      </div>
    </div>
  );
}
