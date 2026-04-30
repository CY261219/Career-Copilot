"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useCVUpload } from "../hooks/useCVUpload";
import { Button } from "@/components/ui/button";

export function CVDropzone() {
  const { uploadCV, isUploading } = useCVUpload();

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        uploadCV(acceptedFiles[0]);
      }
    },
    [uploadCV]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
        ".docx",
      ],
    },
    maxFiles: 1,
    disabled: isUploading,
  });

  return (
    <div className="flex flex-col gap-4">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
          isDragActive
            ? "border-secondary bg-secondary/5"
            : "border-outline-variant hover:border-secondary/50 hover:bg-surface-container-high"
        } ${isUploading ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        <input {...getInputProps()} />
        <span className="material-symbols-outlined text-4xl text-secondary mb-2 block">
          cloud_upload
        </span>
        <p className="font-semibold text-on-surface">
          {isDragActive ? "Drop your CV here" : "Drag & drop your CV"}
        </p>
        <p className="text-sm text-on-surface-variant mt-1">
          Supported formats: PDF, DOCX
        </p>
      </div>

      <div className="flex gap-4">
        <Button
          disabled={isUploading}
          onClick={(e) => {
             e.preventDefault();
             // the root props handles click, this is just visual mock for "Start for Free"
          }}
          className="px-8 py-6 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all active:scale-[0.98] w-full"
        >
          {isUploading ? "Uploading..." : "Start for Free"}
        </Button>
      </div>
    </div>
  );
}
