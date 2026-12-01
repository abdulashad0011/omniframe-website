"use client";
import { useState } from "react";

export default function Home() {
  const [dark, setDark] = useState(false);

  function toggleTheme() {
    const el = document.documentElement;
    el.classList.toggle("dark");
    setDark(!dark);
  }

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-50 w-full h-16 glass flex items-center justify-between px-6">
        <div className="flex items-center gap-3 font-bold text-lg">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="2" y="2" width="16" height="16" rx="4" stroke="#2563EB" strokeWidth="2.5"/>
            <rect x="10" y="10" width="16" height="16" rx="4" stroke="#3B82F6" strokeWidth="2.5"/>
          </svg>
          OmniFrame <span className="text-[#2563EB]">AI</span>
        </div>
        <button onClick={toggleTheme} className="text-xl">{dark ? "☾" : "☀"}</button>
      </header>

      <section className="max-w-container mx-auto px-6 pt-20 pb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          OmniFrame AI.<br />Directed by Intelligence.
        </h1>
        <a href="#studio" className="inline-block bg-[#2563EB] text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition">
          Open Studio
        </a>
      </section>

      <section id="studio" className="max-w-container mx-auto px-6 py-12">
        <div className="glass rounded-2xl p-6 md:p-8">
          <div className="w-full aspect-video bg-black rounded-xl flex items-center justify-center relative mb-6">
            <span className="text-gray-500 text-sm">Cinema Stage - 16:9 Preview</span>
          </div>
        </div>
      </section>
    </main>
  );
}
