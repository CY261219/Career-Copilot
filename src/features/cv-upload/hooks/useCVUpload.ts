import { useMutation } from '@tanstack/react-query';
import { useAppStore } from '@/store/useAppStore';

const MOCK_API_DELAY = 1500;

export const useCVUpload = () => {
  const setUploadState = useAppStore((state) => state.setUploadState);

  const mutation = useMutation({
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    mutationFn: async (_file: File) => {
      // Simulate API call to Go backend REST API
      setUploadState({ isUploading: true, uploadProgress: 0, error: null });

      // Simulate progress
      const progressInterval = setInterval(() => {
        useAppStore.getState().setUploadState({
          uploadProgress: Math.min(useAppStore.getState().upload.uploadProgress + 20, 90)
        });
      }, 300);

      await new Promise((resolve) => setTimeout(resolve, MOCK_API_DELAY));
      clearInterval(progressInterval);

      // Return mock job_id
      const jobId = `job_${Math.random().toString(36).substring(7)}`;
      return { jobId };
    },
    onSuccess: (data) => {
      setUploadState({
        isUploading: false,
        uploadProgress: 100,
        jobId: data.jobId
      });
    },
    onError: (error) => {
      setUploadState({
        isUploading: false,
        uploadProgress: 0,
        error: error instanceof Error ? error.message : 'Upload failed'
      });
    },
  });

  const uploadCV = (file: File) => {
    mutation.mutate(file);
  };

  return {
    uploadCV,
    isUploading: mutation.isPending,
  };
};
