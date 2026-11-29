
"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [theme, setTheme] = useState("light");
  const [activeTab, setActiveTab] = useState(1);
  const [prompt, setPrompt] = useState("");
  const [isRendering, setIsRendering] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showDirector, setShowDirector] = useState(false);
  const [goal, setGoal] = useState("");
  const [advice, setAdvice] = useState("");
  
  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    localStorage.setItem("omni-theme", next);
  };

  const handleGenerate = () => {
    if (!prompt) return;
    setIsRendering(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setIsRendering(false);
          return 0;
        }
        return p + 10;
      });
    }, 300);
  };

  const getDirectorAdvice = () => {
    if(!goal) return;
    setAdvice(`Recommended Tool: OmniCinema 4K. 
Lens: 35mm Prime. 
Lighting: Soft window light. 
Prompt: "Cinematic shot of ${goal}, highly detailed, 4k resolution."`);
  };

  const tabs = ["AI Video", "AI Avatars", "Voice", "Design", "Script", "Clipper", "Editor", "VFX"];
  const pricing = [
    { name: "Free Starter", price: "$0", desc: "Basic local tools" },
    { name: "Creator Pro", price: "$49", desc: "20 mins 4K / 30d" },
    { name: "Studio Ultra", price: "$59", desc: "30 mins 4K / 30d", popular: true },
    { name: "Agency", price: "$199", desc: "50 mins 4K / 30d" },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#202124] dark:bg-[#09090B] dark:text-[#F9FAFB] font-sans transition-colors relative">
      
      {/* HEADER */}
      <header className="sticky top-0 z-50 h-16 border-b border-[#DADCE0] bg-white/80 backdrop-blur-md dark:bg-[#09090B]/80 dark:border-white/10">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 40 40" className="h-7 w-7">
              <rect x="2" y="2" width="22" height="22" rx="6" fill="#2563EB" />
              <rect x="16" y="16" width="22" height="22" rx="6" fill="none" stroke="#2563EB" strokeWidth="2.5" />
            </svg>
            <a href="#" className="text-lg font-semibold">
              OmniFrame <span className="text-[#3B82F6]">AI</span>
            </a>
            <button onClick={toggleTheme} className="ml-2 grid h-8 w-8 place-items-center rounded-full border border-[#DADCE0] dark:border-white/20">
              {theme === "dark" ? "☾" : "☀"}
            </button>
          </div>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#studio" className="hover:text-[#2563EB]">Studio</a>
            <a href="#showcase" className="hover:text-[#2563EB]">Showcase</a>
            <a href="#pricing" className="hover:text-[#2563EB]">Pricing</a>
          </nav>
          <button className="md:hidden border border-[#DADCE0] dark:border-white/20 p-2 rounded-lg">☰</button>
        </div>
      </header>

      {/* HERO */}
      <section className="py-20 text-center">
        <div className="mx-auto max-w-[1280px] px-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#DADCE0] dark:border-white/20 px-3 py-1 text-xs font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]"></span>
            All-in-One 4K Cinema & Studio Suite
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            All-in-One, Directed by Intelligence.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-400">
            A single directed workspace for cinema, avatars, voice, and 3D.
          </p>
        </div>
      </section>

      {/* STUDIO */}
      <section id="studio" className="py-10">
        <div className="mx-auto max-w-[1280px] px-4">
          <div className="rounded-2xl border border-[#DADCE0] bg-white/60 p-5 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-[#121318]/60">
            
            <div className="flex gap-2 overflow-x-auto pb-2 border-b border-[#DADCE0] dark:border-white/10">
              {tabs.map((tab, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i + 1)}
                  className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition ${
                    activeTab === i + 1 ? "bg-[#2563EB] text-white" : "hover:bg-gray-200 dark:hover:bg-white/10"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-3">
              <div className="lg:col-span-2 aspect-video flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/10 to-transparent border border-[#DADCE0] dark:border-white/10">
                 <div className="text-sm font-medium">Cinema Stage · 16:9</div>
                 <div className="text-xs text-gray-500 mt-1">Tab {activeTab} Preview</div>
              </div>
              
              <div className="flex flex-col gap-3">
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your scene..."
                  className="h-full min-h-[120px] rounded-xl border border-[#DADCE0] bg-white/50 p-3 text-sm outline-none focus:border-[#2563EB] dark:border-white/10 dark:bg-black/20"
                />
                <button
                  onClick={handleGenerate}
                  disabled={isRendering || !prompt}
                  className="rounded-xl bg-[#2563EB] py-3 text-sm font-semibold text-white transition hover:bg-[#3B82F6] disabled:opacity-50"
                >
                  {isRendering ? `Rendering... ${progress}%` : "Generate Preview"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-16">
        <div className="mx-auto max-w-[1280px] px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Simple Pricing</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {pricing.map((p, i) => (
              <div key={i} className={`p-6 rounded-2xl border ${p.popular ? 'border-[#2563EB] bg-blue-50/50 dark:bg-blue-900/10' : 'border-[#DADCE0] dark:border-white/10'}`}>
                <h3 className="font-semibold">{p.name}</h3>
                <div className="text-3xl font-bold my-2">{p.price}</div>
                <p className="text-sm text-gray-500 mb-4">{p.desc}</p>
                <button className="w-full py-2 rounded-lg bg-[#2563EB] text-white text-sm">Choose Plan</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#DADCE0] py-10 dark:border-white/10 text-center text-xs text-gray-500">
        © OmniFrame AI · Studio Pipeline Operational
      </footer>

      {/* DIRECTOR BUTTON */}
      <button 
        onClick={() => setShowDirector(true)}
        className="fixed bottom-6 right-6 bg-[#2563EB] text-white p-4 rounded-full shadow-2xl hover:bg-[#3B82F6] transition flex items-center gap-2 font-semibold z-50"
      >
        ✦ OmniDirector
      </button>

      {/* DIRECTOR DRAWER */}
      {showDirector && (
        <div className="fixed inset-0 z-[100] flex justify-end bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-[#121318] h-full p-6 shadow-2xl flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2"><span className="text-[#2563EB]">✦</span> OmniDirector</h2>
              <button onClick={() => setShowDirector(false)} className="text-gray-500 hover:text-black dark:hover:text-white text-xl">✕</button>
            </div>
            
            <textarea 
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Mujhe ek luxury perfume ka ad banana hai..."
              className="w-full border border-[#DADCE0] dark:border-white/20 rounded-xl p-3 h-24 outline-none focus:border-[#2563EB] dark:bg-black/20"
            />
            <button 
              onClick={getDirectorAdvice}
              className="mt-3 bg-[#2563EB] text-white py-2 rounded-lg font-semibold hover:bg-[#3B82F6]"
            >
              Get Advice
            </button>

            {advice && (
              <div className="mt-6 p-4 bg-gray-100 dark:bg-white/5 rounded-xl text-sm whitespace-pre-wrap font-mono">
                {advice}
                <button 
                  onClick={() => {
                    setPrompt(advice.split('Prompt: ')[1].replace(/"/g, ''));
                    setShowDirector(false);
                  }}
                  className="mt-4 w-full bg-black dark:bg-white text-white dark:text-black py-2 rounded-lg font-semibold"
                >
                  Load into Studio
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
