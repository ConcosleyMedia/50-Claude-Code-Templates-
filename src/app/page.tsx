"use client";

import { useState, useMemo } from "react";
import ideas from "@/data/ideas.json";

const NICHES = Array.from(new Set(ideas.map((i) => i.niche))).sort();
const PRICE_TIERS: Record<string, string> = {
  micro: "$5–$9/mo",
  mid: "$15–$29/mo",
  premium: "$39–$99/mo",
};

export default function Home() {
  const [search, setSearch] = useState("");
  const [niche, setNiche] = useState<string | null>(null);
  const [priceTier, setPriceTier] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return ideas.filter((idea) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        idea.name.toLowerCase().includes(q) ||
        idea.tagline.toLowerCase().includes(q) ||
        idea.niche.toLowerCase().includes(q);
      const matchesNiche = !niche || idea.niche === niche;
      const matchesTier = !priceTier || idea.price_tier === priceTier;
      return matchesSearch && matchesNiche && matchesTier;
    });
  }, [search, niche, priceTier]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 text-xs font-semibold text-violet-300 uppercase tracking-widest mb-5">
          <span className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
          50 Blueprints
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-white via-violet-200 to-indigo-300 bg-clip-text text-transparent">
          MVP Blueprint Factory
        </h1>
        <p className="text-white/40 max-w-xl mx-auto text-base">
          Complete build kits for subscription apps. Research, PRDs, tech
          designs, and AI-ready agent docs — pick one and start building.
        </p>
      </div>

      {/* Setup Guide CTA */}
      <a
        href="/guide"
        className="block mb-10 bg-yellow-400/10 border border-yellow-400/30 rounded-2xl p-5 hover:bg-yellow-400/15 transition-all group"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-yellow-400 text-black flex items-center justify-center text-lg font-bold shrink-0">
              ?
            </span>
            <div>
              <h3 className="text-[15px] font-bold text-yellow-300">
                New here? Read the Setup Guide
              </h3>
              <p className="text-[13px] text-yellow-300/50">
                Step-by-step instructions for Claude Code, Codex, Cursor, and more
              </p>
            </div>
          </div>
          <svg
            className="w-5 h-5 text-yellow-400/50 group-hover:translate-x-1 transition-transform shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </a>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <svg
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search ideas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/25 transition-all"
          />
        </div>
        <select
          value={niche || ""}
          onChange={(e) => setNiche(e.target.value || null)}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/70 focus:outline-none focus:border-violet-500/50 cursor-pointer"
        >
          <option value="">All Niches</option>
          {NICHES.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        <select
          value={priceTier || ""}
          onChange={(e) => setPriceTier(e.target.value || null)}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/70 focus:outline-none focus:border-violet-500/50 cursor-pointer"
        >
          <option value="">All Price Tiers</option>
          <option value="micro">Micro ({PRICE_TIERS.micro})</option>
          <option value="mid">Mid ({PRICE_TIERS.mid})</option>
          <option value="premium">Premium ({PRICE_TIERS.premium})</option>
        </select>
      </div>

      {/* Count */}
      <p className="text-xs text-white/30 mb-5">
        Showing {filtered.length} of {ideas.length} blueprints
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((idea) => (
          <div
            key={idea.id}
            className="group bg-white/[0.03] border border-white/[0.07] rounded-2xl p-5 hover:border-violet-500/30 hover:bg-violet-500/[0.04] transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <span className="text-[11px] font-bold text-violet-400/50 font-mono">
                  #{idea.id}
                </span>
                <h3 className="text-[15px] font-semibold text-white/90 leading-tight mt-0.5">
                  {idea.name}
                </h3>
              </div>
              <span
                className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0 ${
                  idea.price_tier === "micro"
                    ? "bg-emerald-500/15 text-emerald-400"
                    : idea.price_tier === "mid"
                      ? "bg-blue-500/15 text-blue-400"
                      : "bg-amber-500/15 text-amber-400"
                }`}
              >
                {idea.price_range}
              </span>
            </div>
            <p className="text-[13px] text-white/40 leading-relaxed mb-3">
              {idea.tagline}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-white/20 bg-white/5 px-2.5 py-0.5 rounded-full">
                {idea.niche}
              </span>
              <a
                href={`/downloads/${idea.id}-${idea.slug}.zip`}
                download
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-violet-300"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download Kit
              </a>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-white/30 text-sm">
          No blueprints match your search. Try a different query.
        </div>
      )}
    </div>
  );
}
