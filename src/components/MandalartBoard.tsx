"use client";

import GridBlock from "./GridBlock";
import { useRef } from "react";
import html2canvas from "html2canvas";
import { Download, Trash2 } from "lucide-react";
import { useMandalartStore } from "@/store/useMandalartStore";

export default function MandalartBoard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const { clearData } = useMandalartStore();

  const handleDownload = async () => {
    if (!boardRef.current) return;

    try {
      const canvas = await html2canvas(boardRef.current, {
        scale: 2, // 고해상도
        backgroundColor: "#f9fafb", // gray-50
      });

      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = `mandalart-${new Date().getTime()}.png`;
      link.click();
    } catch (err) {
      console.error("Failed to capture image:", err);
      alert("이미지 저장에 실패했습니다.");
    }
  };

  const handleClear = () => {
    if (confirm("모든 내용을 지우시겠습니까? 복구할 수 없습니다.")) {
      clearData();
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-5xl mx-auto p-2 sm:p-4">
      {/* Controls */}
      <div className="flex gap-3 w-full justify-end">
        <button
          onClick={handleClear}
          className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 bg-white border border-red-200 rounded-lg hover:bg-red-50 transition-colors shadow-sm"
        >
          <Trash2 className="w-4 h-4" />
          <span className="hidden sm:inline">초기화</span>
        </button>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">이미지로 저장</span>
        </button>
      </div>

      {/* Board */}
      <div 
        ref={boardRef} 
        className="grid grid-cols-3 gap-1 sm:gap-2 p-2 sm:p-4 bg-white rounded-xl shadow-lg border border-gray-100 w-full aspect-square max-w-[800px]"
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <GridBlock key={i} blockIndex={i} />
        ))}
      </div>
    </div>
  );
}
