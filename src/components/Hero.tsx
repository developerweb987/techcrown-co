import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center bg-slate-950 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Premium Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-[350px] w-[350px] rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="mx-auto max-w-5xl text-center relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-1.5 text-xs font-medium text-cyan-400 mb-8 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>Empowering Next-Gen Digital Environments</span>
        </div>
        
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl md:text-7xl leading-[1.1]">
          Architecting Radical <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Digital Transformations
          </span>
        </h1>
        
        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-400 font-normal leading-relaxed">
          At Techcrown Co, we orchestrate world-class software, highly-curated UX/UI, and tactical AI workflows engineered to escalate enterprise growth.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="#services"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Explore Services
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/40 px-8 py-4 text-sm font-semibold text-white hover:bg-slate-900 hover:border-slate-700 transition-all duration-300 backdrop-blur-sm transform hover:-translate-y-0.5"
          >
            Let's Talk <ArrowUpRight className="h-4 w-4 text-slate-400" />
          </a>
        </div>
      </div>
    </section>
  );
}