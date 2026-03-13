import { allConcepts } from "@/data/mockData";
import { ConceptCard } from "@/components/Cards";

export default function ConceptsPage() {
  return (
    <div className="space-y-8 pb-10">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">AI Concepts</h1>
        <p className="text-slate-400">Master the fundamental ideas behind artificial intelligence with simplified explanations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allConcepts.map((concept) => (
          <ConceptCard 
            key={concept.title} 
            title={concept.title} 
            explanation={concept.explanation} 
            difficulty={concept.difficulty} 
          />
        ))}
        {/* Repeating to fill the grid for prototype */}
        {allConcepts.map((concept, idx) => (
          <ConceptCard 
            key={`${concept.title}-${idx}`} 
            title={concept.title + " II"} 
            explanation={concept.explanation} 
            difficulty={concept.difficulty} 
          />
        ))}
      </div>
    </div>
  );
}
