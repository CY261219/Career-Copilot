import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';

const MOCK_STREAM_CHUNKS = [
  "Analyzing CV structure...\n",
  "Extracting core competencies: Python, React, Next.js, Go...\n",
  "Evaluating experience vs market requirements...\n",
  "\n---\n\n",
  "**Skills Alignment:**\n",
  "Your Python and SQL proficiency matches top-tier requirements. You show strong capabilities in modern frontend frameworks.\n\n",
  "**AI Insight:**\n",
  "Recommended: Add 'Stakeholder Management' and 'System Architecture' to your summary to target Senior/Staff roles.\n\n",
  "**Match Score:** 94%\n",
];

export const useAIStream = (jobId: string | null) => {
  const setStreamingState = useAppStore((state) => state.setStreamingState);
  const appendStreamingContent = useAppStore((state) => state.appendStreamingContent);

  useEffect(() => {
    if (!jobId) return;

    // Simulate establishing a WebSocket connection
    setStreamingState({ isStreaming: true, content: '', isComplete: false, error: null });

    let chunkIndex = 0;

    const streamInterval = setInterval(() => {
      if (chunkIndex < MOCK_STREAM_CHUNKS.length) {
        // Simulate typing effect by pushing characters
        const chunk = MOCK_STREAM_CHUNKS[chunkIndex];

        let charIndex = 0;
        const typeInterval = setInterval(() => {
          if (charIndex < chunk.length) {
             appendStreamingContent(chunk[charIndex]);
             charIndex++;
          } else {
             clearInterval(typeInterval);
             chunkIndex++;
          }
        }, 30); // Type speed

      } else {
        clearInterval(streamInterval);
        setStreamingState({ isStreaming: false, isComplete: true });
      }
    }, 1000); // Delay between chunks

    return () => {
      clearInterval(streamInterval);
    };
  }, [jobId, setStreamingState, appendStreamingContent]);
};
