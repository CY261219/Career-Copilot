import { TopNavBar } from "@/components/layout/TopNavBar";
import { Footer } from "@/components/layout/Footer";
import { BentoFeatures } from "@/components/sections/BentoFeatures";
import { CTASection } from "@/components/sections/CTASection";
import { CVDropzone } from "@/features/cv-upload/components/CVDropzone";
import { LiveAnalysis } from "@/features/ai-streaming/components/LiveAnalysis";

export default function Home() {
  return (
    <>
      <TopNavBar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex items-center justify-center overflow-hidden px-6 lg:px-12">
          <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase">
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                Next-Gen Career Intelligence
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-on-surface leading-[1.1] tracking-tight font-headline">
                Land Your Dream Job with AI-Powered <span className="text-secondary">Career Copilot</span>
              </h1>
              <p className="text-lg text-on-surface-variant max-w-lg leading-relaxed font-body">
                Navigate the modern job market with an elite digital architect. From CV analysis to precision job matching, we turn your career goals into reality.
              </p>

              <div className="pt-4 max-w-md">
                 <CVDropzone />
              </div>

              <div className="flex items-center gap-4 pt-6 text-on-surface-variant">
                <div className="flex -space-x-3">
                  {/* Using unoptimized generic placeholder images to match the layout */}
                  {/* eslint-disable @next/next/no-img-element */}
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"/>
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"/>
                  <img alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80"/>
                  {/* eslint-enable @next/next/no-img-element */}
                </div>
                <span className="text-sm font-medium">Joined by 10,000+ professionals this month</span>
              </div>
            </div>

            <LiveAnalysis />

          </div>
        </section>

        <BentoFeatures />
        <CTASection />
      </main>

      <Footer />
    </>
  );
}
