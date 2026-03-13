import { latestNews } from "@/data/mockData";
import { NewsCard } from "@/components/NewsCard";
import { BookmarkIcon } from "lucide-react";

export default function BookmarksPage() {
  const savedArticles = latestNews.slice(0, 2); // Dummy saved articles

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-indigo-500/10 rounded-xl">
          <BookmarkIcon className="w-6 h-6 text-indigo-400" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-1">Your Bookmarks</h1>
          <p className="text-slate-400">Read the articles you've saved for later.</p>
        </div>
      </div>

      <div className="pt-6">
        {savedArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedArticles.map((article) => (
              <NewsCard key={article.id} {...article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-6 border-2 border-dashed border-slate-800 rounded-2xl bg-slate-900/50">
            <BookmarkIcon className="w-12 h-12 text-slate-600 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium text-white mb-2">No bookmarks yet</h3>
            <p className="text-slate-400">Articles you save will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
