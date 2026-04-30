"use client";

import { motion } from "framer-motion";

export function CTASection() {
  return (
    <section className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto bg-primary-container rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary rounded-full blur-[120px]"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary-fixed rounded-full blur-[120px]"></div>
        </div>

        <div className="relative z-10 space-y-8">
          <h2 className="text-4xl lg:text-6xl font-extrabold text-on-primary tracking-tight">
            Ready to architect your next big move?
          </h2>
          <p className="text-on-primary-container text-lg max-w-2xl mx-auto">
            Join the new era of career progression. Intelligent, personalized, and designed for winners.
          </p>
          <div className="pt-6">
            <button className="bg-secondary-fixed text-on-secondary-fixed px-10 py-5 rounded-2xl font-black text-xl hover:bg-secondary-container transition-all active:scale-95 shadow-lg">
              Get Started Now
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
