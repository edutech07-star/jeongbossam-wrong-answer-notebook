"use client";

import { useCallback, useState } from "react";

interface ImageUploaderProps {
  onImageSelect: (file: File, base64: string) => void;
  imagePreview: string | null;
}

/** 드래그앤드롭 이미지 업로드 */
export default function ImageUploader({ onImageSelect, imagePreview }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = (e.target?.result as string).split(",")[1];
      onImageSelect(file, base64);
    };
    reader.readAsDataURL(file);
  }, [onImageSelect]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, [processFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  }, [processFile]);

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed rounded-xl transition-colors cursor-pointer
        ${isDragging
          ? "border-indigo-500 bg-indigo-50"
          : "border-slate-300 bg-slate-50 hover:border-indigo-400"}
      `}
      style={{ minHeight: "220px" }}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
      />
      {imagePreview ? (
        <div className="flex flex-col items-center justify-center p-4 gap-3">
          <img
            src={`data:image/jpeg;base64,${imagePreview}`}
            alt="업로드된 문제"
            className="max-h-64 rounded-lg shadow-sm object-contain border border-slate-200"
          />
          <p className="text-sm text-slate-500">클릭하여 다른 이미지로 교체</p>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full gap-2 py-12">
          <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
          </svg>
          <p className="text-slate-700 font-medium">문제 사진을 드래그하거나 클릭해 업로드</p>
          <p className="text-slate-400 text-sm">JPG · PNG · GIF 지원</p>
        </div>
      )}
    </div>
  );
}
