import { trendingTopics } from "@/data/mockData";
import { TopicTag } from "@/components/Cards";
import { TrendingUp, Activity } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function TrendingPage() {
  return (
    <div className="space-y-8 pb-10">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Trending Topics</h1>
        <p className="text-slate-400">What everyone is talking about in the world of Artificial Intelligence right now.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {trendingTopics.map((topic, i) => (
            <Card key={topic} className="bg-slate-900 border-slate-800 hover:border-slate-700 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-2xl text-white">#{topic}</CardTitle>
                <div className="flex items-center text-emerald-400 text-sm font-medium">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +{(12 - i) * 14}%
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 text-sm mb-4">
                  Increasing discussion volume across major AI communities, research publications, and general news regarding {topic}.
                </p>
                <div className="flex gap-2">
                  <TopicTag topic="News" />
                  <TopicTag topic="Research" />
                  <TopicTag topic="Discussions" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="flex items-center text-lg text-white">
                <Activity className="w-5 h-5 mr-2 text-indigo-400" />
                Velocity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {trendingTopics.slice(0, 5).map((topic, i) => (
                  <li key={i} className="flex items-center justify-between border-b border-slate-800 pb-3 last:border-0 last:pb-0">
                    <span className="text-slate-300 font-medium">#{topic}</span>
                    <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">Fast rising</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
