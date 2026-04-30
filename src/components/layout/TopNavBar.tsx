"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function TopNavBar() {
  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-4 max-w-full bg-white/70 backdrop-blur-xl shadow-sm">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-black text-slate-900 tracking-tight">Career Copilot</span>
      </div>
      <div className="hidden md:flex items-center gap-8">
        <Link href="#about" className="font-headline text-sm font-semibold tracking-wide uppercase text-slate-600 hover:text-teal-500 transition-all">
          About
        </Link>
        <Link href="#features" className="font-headline text-sm font-semibold tracking-wide uppercase text-teal-600 border-b-2 border-teal-600 transition-all">
          Features
        </Link>
        <Link href="#pricing" className="font-headline text-sm font-semibold tracking-wide uppercase text-slate-600 hover:text-teal-500 transition-all">
          Pricing
        </Link>
      </div>
      <div className="flex items-center gap-4">
        <button className="font-headline text-sm font-semibold tracking-wide uppercase text-slate-600 hover:text-teal-500 transition-all active:opacity-80">
          Login
        </button>
        <Button className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-headline text-sm font-semibold tracking-wide uppercase hover:opacity-90 active:scale-95 transition-all h-auto">
          Sign Up
        </Button>
      </div>
    </nav>
  );
}
