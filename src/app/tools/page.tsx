import { aiTools } from "@/data/mockData";
import { ToolCard } from "@/components/Cards";
import { Button } from "@/components/ui/button";

export default function ToolsPage() {
  const categories = ["All", "Writing", "Coding", "Video", "Image", "Research"];

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">AI Tools Directory</h1>
        <p className="text-slate-400">Discover and compare the best artificial intelligence tools tailored for your workflow.</p>
      </div>

      <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-1 overflow-x-auto hide-scrollbar w-max">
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* We just duplicate the tools array to show grid for prototype */}
        {[...aiTools, ...aiTools].map((tool, i) => (
          <ToolCard 
            key={`${tool.id}-${i}`} 
            name={tool.name} 
            description={tool.description} 
            category={tool.category} 
            logo={tool.logo} 
          />
        ))}
      </div>
    </div>
  );
}
