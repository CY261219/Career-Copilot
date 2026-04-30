export interface UploadState {
  isUploading: boolean;
  uploadProgress: number;
  jobId: string | null;
  error: string | null;
}

export interface StreamingState {
  isStreaming: boolean;
  content: string;
  error: string | null;
  isComplete: boolean;
}

export interface AppState {
  upload: UploadState;
  streaming: StreamingState;

  // Actions
  setUploadState: (state: Partial<UploadState>) => void;
  setStreamingState: (state: Partial<StreamingState>) => void;
  appendStreamingContent: (chunk: string) => void;
  reset: () => void;
}
