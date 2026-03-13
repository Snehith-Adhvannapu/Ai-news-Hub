import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bookmark, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NewsCardProps {
  title: string;
  source: string;
  published: string;
  image: string;
  bullets: string[];
}

export function NewsCard({ title, source, published, image, bullets }: NewsCardProps) {
  return (
    <Card className="bg-slate-900 border-slate-800 text-slate-200 overflow-hidden hover:border-slate-700 transition-all duration-300 group flex flex-col h-full">
      <div className="h-48 overflow-hidden relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          <Badge variant="secondary" className="bg-slate-950/80 hover:bg-slate-950 backdrop-blur-md text-slate-200 border-none">
            {source}
          </Badge>
        </div>
      </div>
      <CardHeader className="pb-3 flex-1">
        <div className="flex justify-between items-start gap-4 mb-2">
          <CardTitle className="text-lg leading-tight group-hover:text-indigo-400 transition-colors">
            {title}
          </CardTitle>
          <button className="text-slate-500 hover:text-indigo-400 shrink-0">
            <Bookmark className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-slate-500">{published}</p>
      </CardHeader>
      <CardContent className="pb-4">
        <ul className="space-y-2 text-sm text-slate-400">
          {bullets.map((bullet, idx) => (
            <li key={idx} className="flex gap-2 items-start">
              <span className="text-indigo-500 mt-0.5">•</span>
              <span className="leading-snug">{bullet}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="pt-0 mt-auto">
        <Button className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200" variant="secondary">
          Read Article <ExternalLink className="w-4 h-4 ml-2" />
        </Button>
      </CardFooter>
    </Card>
  );
}
