import { User, Settings, Clock, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  return (
    <div className="space-y-8 pb-10 max-w-4xl">
      <div className="flex items-center gap-6 pb-8 border-b border-slate-800">
        <div className="w-24 h-24 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center border-2 border-indigo-500/50">
          <User className="w-12 h-12" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Alex Maker</h1>
          <p className="text-slate-400">alex@example.com <span className="text-slate-600 mx-2">•</span> Free Tier</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
        
        {/* Reading History */}
        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-5 h-5 text-indigo-400" />
              <h3 className="text-xl font-semibold text-white">Recent Reads</h3>
            </div>
            <ul className="space-y-4">
              {[
                { title: "OpenAI Released New Multimodal Model", time: "2 hours ago" },
                { title: "GPT-5 Rumors: What you need to know", time: "Yesterday" },
                { title: "Understanding Transformer Models", time: "3 days ago" },
              ].map((item, idx) => (
                <li key={idx} className="flex justify-between items-start gap-4">
                  <span className="text-slate-300 font-medium hover:text-indigo-400 cursor-pointer transition-colors max-w-xs truncate">{item.title}</span>
                  <span className="text-xs text-slate-500 mt-1 shrink-0">{item.time}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Topics of Interest */}
        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="w-5 h-5 text-indigo-400" />
              <h3 className="text-xl font-semibold text-white">Your Interests</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="border-indigo-500/50 text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 cursor-pointer">Artificial Intelligence</Badge>
              <Badge variant="outline" className="border-indigo-500/50 text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 cursor-pointer">Machine Learning</Badge>
              <Badge variant="outline" className="border-slate-700 text-slate-300 bg-slate-800 hover:bg-slate-700 cursor-pointer">Generative AI</Badge>
              <Badge variant="outline" className="border-slate-700 text-slate-300 bg-slate-800 hover:bg-slate-700 cursor-pointer">Robotics</Badge>
              <Badge variant="outline" className="border-slate-700 text-slate-300 bg-slate-800 hover:bg-slate-700 cursor-pointer">LLMs</Badge>
            </div>
            
            <p className="text-sm text-slate-500 mt-6 pt-4 border-t border-slate-800/50">
              Personalize your feed by interacting with specific topics or selecting new ones.
            </p>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
