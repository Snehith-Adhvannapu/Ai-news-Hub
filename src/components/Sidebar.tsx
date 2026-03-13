"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Home,
  Newspaper,
  CalendarDays,
  Lightbulb,
  Wrench,
  BookOpen,
  TrendingUp,
  Bookmark,
  Mail,
  User,
  BrainCircuit
} from "lucide-react";

const routes = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Latest AI News", icon: Newspaper, href: "/news" },
  { label: "Weekly Insights", icon: CalendarDays, href: "/insights" },
  { label: "AI Concepts", icon: Lightbulb, href: "/concepts" },
  { label: "AI Tools", icon: Wrench, href: "/tools" },
  { label: "Research Simplified", icon: BookOpen, href: "/research" },
  { label: "Trending Topics", icon: TrendingUp, href: "/trending" },
  { label: "Bookmarks", icon: Bookmark, href: "/bookmarks" },
  { label: "Newsletter", icon: Mail, href: "/newsletter" },
  { label: "Profile", icon: User, href: "/profile" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="space-y-4 py-4 flex flex-col h-full bg-slate-950 text-slate-300 w-64 border-r border-slate-800 shrink-0">
      <div className="px-3 py-2 flex-1">
        <Link href="/" className="flex items-center pl-3 mb-10 gap-2">
          <BrainCircuit className="w-8 h-8 text-indigo-500" />
          <h1 className="text-xl font-bold text-white tracking-tight">AI INSIGHT HUB</h1>
        </Link>
        <div className="space-y-1">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-white hover:bg-slate-900 rounded-lg transition-colors",
                pathname === route.href ? "text-white bg-slate-900" : "text-slate-400"
              )}
            >
              <div className="flex items-center flex-1">
                <route.icon className={cn("h-5 w-5 mr-3", pathname === route.href ? "text-indigo-500" : "text-slate-400 group-hover:text-indigo-500")} />
                {route.label}
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="px-6 py-4">
        <p className="text-xs text-slate-500 font-medium">Learn AI while staying updated.</p>
      </div>
    </div>
  );
}
