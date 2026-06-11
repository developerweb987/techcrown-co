import React from "react";
import { Laptop, Palette, Megaphone, Code, Smartphone, Mail, Video, Brain } from "lucide-react";

export default function Services() {
  const services = [
    { title: "Web Development", description: "Bespoke, blazingly fast Next.js applications engineered for structural performance.", icon: Laptop },
    { title: "UX/UI Designing", description: "User-centric design system constructs that establish intuitive user mechanics.", icon: Palette },
    { title: "Digital Marketing", description: "Performance marketing frameworks crafted to unlock high-intent conversions.", icon: Megaphone },
    { title: "Software Development", description: "Highly scalable engineered backend enterprise stacks configured for zero downtime.", icon: Code },
    { title: "Apps Development", description: "Immersive multi-platform native and hybrid mobile experiences built from scratch.", icon: Smartphone },
    { title: "Email Marketing", description: "High-deliverability targeted campaign automations tailored to maximize LTV.", icon: Mail },
    { title: "Video Editing", description: "Premium post-production cinematic narratives designed to engage audiences.", icon: Video },
    { title: "AI Solutions", description: "Integration of custom Large Language Models and automated workflow pipelines.", icon: Brain },
  ];

  return (
    <section id="services" className="bg-slate-950 py-24 border-t border-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-cyan-400">Our Services</h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Technical Competence Built Around Elite Quality
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index} 
                className="group relative rounded-2xl border border-slate-900 bg-slate-900/30 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-slate-800 hover:bg-slate-900/60"
              >
                <div className="inline-flex rounded-xl bg-slate-950 p-3 text-cyan-400 border border-slate-850 group-hover:text-purple-400 transition-colors duration-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white tracking-wide">{service.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed font-light">{service.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}