import { create } from 'zustand';
import { AppState } from '../types';

const initialState = {
  upload: {
    isUploading: false,
    uploadProgress: 0,
    jobId: null,
    error: null,
  },
  streaming: {
    isStreaming: false,
    content: '',
    error: null,
    isComplete: false,
  },
};

export const useAppStore = create<AppState>((set) => ({
  ...initialState,

  setUploadState: (state) =>
    set((prev) => ({
      upload: { ...prev.upload, ...state }
    })),

  setStreamingState: (state) =>
    set((prev) => ({
      streaming: { ...prev.streaming, ...state }
    })),

  appendStreamingContent: (chunk) =>
    set((prev) => ({
      streaming: {
        ...prev.streaming,
        content: prev.streaming.content + chunk
      }
    })),

  reset: () => set(initialState),
}));
