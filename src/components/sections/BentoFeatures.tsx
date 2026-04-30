"use client";

import { motion } from "framer-motion";

export function BentoFeatures() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-surface-container-low" id="features">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 space-y-4"
        >
          <span className="text-label text-on-primary-fixed-variant font-bold tracking-[0.2em] uppercase text-sm">Capabilities</span>
          <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight">The Architect&apos;s Toolkit</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px]">
          {/* Large Bento Cell: Job Matching */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-8 bg-surface-container-lowest rounded-[2rem] p-8 flex flex-col justify-between group overflow-hidden relative"
          >
            <div className="z-10">
              <div className="w-12 h-12 bg-secondary-container rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-on-secondary-container">temp_preferences_custom</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Precision Job Matching</h3>
              <p className="text-on-surface-variant max-w-md">Our neural network scans 10,000+ job boards daily to find roles where you don&apos;t just fit—you thrive.</p>
            </div>
            {/* Using a placeholder for abstract network image */}
            <div className="absolute right-0 bottom-0 w-1/2 h-1/2 bg-gradient-to-tl from-secondary-container/30 to-transparent opacity-20 group-hover:opacity-40 transition-opacity blur-xl rounded-full translate-x-1/4 translate-y-1/4"></div>
          </motion.div>

          {/* Small Bento Cell: CV Analysis */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 bg-primary-container text-on-primary rounded-[2rem] p-8 flex flex-col justify-between"
          >
            <div className="w-12 h-12 bg-primary-fixed rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-primary-container">analytics</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">CV Analysis</h3>
              <p className="text-on-primary-container text-sm">Deep-scan your resume for ATS compatibility and semantic gaps.</p>
            </div>
          </motion.div>

          {/* Small Bento Cell: Cover Letter */}
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
            className="md:col-span-4 bg-secondary text-on-secondary rounded-[2rem] p-8 flex flex-col justify-between"
          >
            <div className="w-12 h-12 bg-secondary-fixed rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-on-secondary-fixed-variant">edit_note</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">Smart Cover Letter</h3>
              <p className="opacity-80 text-sm">Tailored letters generated in seconds, matching the specific company culture.</p>
            </div>
          </motion.div>

          {/* Large Bento Cell: Pricing/Status */}
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.3 }}
            className="md:col-span-8 bg-surface-container-lowest rounded-[2rem] p-8 flex items-center justify-between overflow-hidden"
          >
            <div className="space-y-4 max-w-xs">
              <h3 className="text-2xl font-bold">Premium Intelligence</h3>
              <p className="text-on-surface-variant">Unlock the full power of Career Copilot with our tiered architectural plans.</p>
              <button className="text-secondary font-bold inline-flex items-center gap-2 group">
                View Pricing Plans <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
            <div className="hidden lg:block h-full border-l border-outline-variant/30 pl-12 py-4">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-secondary"></div>
                  <span className="text-sm font-medium">Unlimited Scans</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-secondary"></div>
                  <span className="text-sm font-medium">Interview Coaching</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-secondary"></div>
                  <span className="text-sm font-medium">Salary Insights</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
