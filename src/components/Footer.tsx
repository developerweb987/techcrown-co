import React from "react";
import { Crown } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 text-slate-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-2">
          <Crown className="h-5 w-5 text-cyan-400" />
          <span className="text-sm font-bold tracking-wider text-white">
            Techcrown<span className="text-cyan-400"> Co.</span>
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-xs font-medium">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        <p className="text-xs text-slate-600">
          &copy; {currentYear} Techcrown Co. All rights reserved.
        </p>

      </div>
    </footer>
  );
}