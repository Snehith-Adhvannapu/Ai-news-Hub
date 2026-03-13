import { Bell, Search, UserCircle } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Topbar() {
  return (
    <div className="h-16 flex items-center shrink-0 border-b border-slate-800 bg-slate-950 px-6 gap-x-4">
      <div className="flex-1 flex justify-start items-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
          <Input 
            placeholder="Search AI news, tools, or concepts..." 
            className="pl-9 bg-slate-900 border-none text-slate-200 placeholder:text-slate-500 focus-visible:ring-1 focus-visible:ring-indigo-500 rounded-full h-9"
          />
        </div>
      </div>
      <div className="flex gap-x-4 items-center">
        <button className="text-slate-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
        </button>
        <button className="text-slate-400 hover:text-white transition-colors">
          <UserCircle className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
