"use client";

import { useAppStore } from "@/store/useAppStore";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { useAIStream } from "../hooks/useAIStream";
import ReactMarkdown from "react-markdown";

export function LiveAnalysis() {
  const { isUploading, uploadProgress, jobId } = useAppStore((state) => state.upload);
  const { isStreaming, content, isComplete } = useAppStore((state) => state.streaming);

  // Start listening to the mock stream when jobId is present
  useAIStream(jobId);

  return (
    <div className="relative">
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-secondary-container/20 rounded-full blur-[100px]"></div>
      <div className="relative bg-surface-container-lowest p-8 rounded-[2.5rem] shadow-2xl border border-outline-variant/10 min-h-[400px]">
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-error/20"></div>
              <div className="w-3 h-3 rounded-full bg-secondary-container"></div>
              <div className="w-3 h-3 rounded-full bg-primary-fixed"></div>
            </div>
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
              {(isUploading || isStreaming) && (
                 <span className="relative flex h-2 w-2">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                 </span>
              )}
              Live Analysis
            </span>
          </div>

          <AnimatePresence mode="wait">
            {!isUploading && !jobId && (
               <motion.div
                 key="idle"
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 exit={{ opacity: 0 }}
                 className="flex flex-col items-center justify-center h-[250px] text-on-surface-variant text-center space-y-4"
               >
                 <span className="material-symbols-outlined text-6xl opacity-20">analytics</span>
                 <p>Upload your CV to start the analysis.</p>
               </motion.div>
            )}

            {isUploading && (
              <motion.div
                key="uploading"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-semibold">
                    <span>Uploading Document</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                    <motion.div
                      className="bg-secondary h-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <Skeleton className="h-20 w-full rounded-xl bg-surface-container-high animate-pulse" />
                  <Skeleton className="h-20 w-full rounded-xl bg-surface-container-high animate-pulse delay-75" />
                </div>
              </motion.div>
            )}

            {(isStreaming || isComplete) && (
               <motion.div
                 key="streaming"
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="space-y-4 text-sm prose prose-sm prose-slate max-w-none"
               >
                  {isComplete && (
                    <div className="p-6 bg-surface-container-low rounded-2xl space-y-4 mb-6">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold m-0 text-on-surface">Match Score</h4>
                        <span className="text-2xl font-black text-secondary">94%</span>
                      </div>
                      <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "94%" }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="bg-secondary h-full"
                        />
                      </div>
                    </div>
                  )}
                  <div className="bg-surface p-4 rounded-xl text-on-surface whitespace-pre-wrap">
                     <ReactMarkdown>{content}</ReactMarkdown>
                     {isStreaming && (
                       <span className="inline-block w-2 h-4 ml-1 bg-secondary animate-pulse" />
                     )}
                  </div>
               </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
