"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { buildSearchHref } from "@/lib/utils";

export function QuickSearch({ initialValue = "" }: { initialValue?: string }) {
  const [query, setQuery] = useState(initialValue);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function submitSearch() {
    startTransition(() => {
      router.push(buildSearchHref({ query }));
    });
  }

  return (
    <div className="rounded-[2rem] border border-white/70 bg-white p-3 shadow-2xl shadow-emerald-100/70">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex flex-1 items-center gap-3 rounded-[1.4rem] border border-slate-200 bg-slate-50 px-4 py-3">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                submitSearch();
              }
            }}
            placeholder="Search for milk, bread, avocado..."
            className="min-w-0 flex-1 border-none bg-transparent text-base text-slate-950 outline-none placeholder:text-slate-400"
          />
        </label>
        <button
          type="button"
          onClick={submitSearch}
          disabled={isPending}
          className="rounded-[1.4rem] bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-wait disabled:opacity-70"
        >
          {isPending ? "Searching..." : "Find prices"}
        </button>
      </div>
    </div>
  );
}
