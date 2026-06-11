import React from "react";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const points: string[] = [
    "Uncompromising 'Crown-level' software infrastructure engineering",
    "Agile sprint design delivery backed by verified UI testing paradigms",
    "Continuous development pipelines leveraging artificial intelligence automation"
  ];

  return (
    <section id="about" className="bg-slate-950 py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -z-10 h-96 w-96 rounded-full bg-purple-500/5 blur-[120px]" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-base font-semibold uppercase tracking-wider text-cyan-400">About Us</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Setting the High Benchmark in Tech Excellence
            </p>
            <p className="mt-6 text-base text-slate-400 leading-relaxed">
              At Techcrown Co, we believe your technological identity should command industry standards. We don't build generic boilerplate tools; we build modern software architectures intended to deliver long-term product supremacy.
            </p>
            
            <div className="mt-8 space-y-4">
              {points.map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-300 text-sm font-medium">{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:ml-4">
            <div className="aspect-video w-full rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-1 border border-slate-800 shadow-xl relative">
              <div className="h-full w-full bg-slate-950 rounded-xl p-8 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="h-2 w-12 rounded bg-cyan-400" />
                  <div className="h-2 w-24 rounded bg-slate-800" />
                </div>
                <div className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent">
                  100% Client Velocity
                </div>
                <p className="text-xs text-slate-500 tracking-wider uppercase">Techcrown Co Operating Standard</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}