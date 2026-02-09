"use client";

import GridBlock from "./GridBlock";
import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import { Download, Trash2, Loader2 } from "lucide-react";
import { useMandalartStore } from "@/store/useMandalartStore";

export default function MandalartBoard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const { clearData } = useMandalartStore();
  const [isSaving, setIsSaving] = useState(false);

  const handleDownload = async () => {
    if (!boardRef.current) return;
    setIsSaving(true);

    try {
      // 폰트 로딩 대기 등 안정성을 위해 잠시 지연
      await new Promise((resolve) => setTimeout(resolve, 100));

      const canvas = await html2canvas(boardRef.current, {
        scale: 2,
        backgroundColor: "#ffffff", // 배경색 흰색 고정
        useCORS: true, // 크로스 오리진 이미지 허용
        logging: false,
        onclone: (clonedDoc) => {
          // 복제된 DOM에서 textarea를 div로 변환
          const textareas = clonedDoc.querySelectorAll("textarea");
          textareas.forEach((textarea) => {
            const div = clonedDoc.createElement("div");
            div.innerText = textarea.value;
            
            // 스타일 복사
            const style = window.getComputedStyle(textarea);
            div.style.width = "100%";
            div.style.height = "100%";
            div.style.display = "flex";
            div.style.alignItems = "center";
            div.style.justifyContent = "center";
            div.style.textAlign = "center";
            div.style.fontSize = style.fontSize;
            div.style.fontFamily = style.fontFamily;
            div.style.fontWeight = style.fontWeight;
            div.style.lineHeight = style.lineHeight;
            div.style.color = style.color;
            div.style.whiteSpace = "pre-wrap"; // 줄바꿈 유지
            div.style.wordBreak = "break-word"; // 단어 줄바꿈
            div.style.overflow = "hidden";

            if (textarea.parentNode) {
              textarea.parentNode.replaceChild(div, textarea);
            }
          });
        },
      });

      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = `mandalart-${new Date().toISOString().slice(0, 10)}.png`;
      link.click();
    } catch (err) {
      console.error("Failed to capture image:", err);
      alert("이미지 저장에 실패했습니다. 다시 시도해주세요.");
    } finally {
      setIsSaving(false);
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
          disabled={isSaving}
          className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
          <span className="hidden sm:inline">{isSaving ? "저장 중..." : "이미지로 저장"}</span>
        </button>
      </div>

      {/* Board */}
      <div 
        ref={boardRef} 
        className="grid grid-cols-3 gap-1 sm:gap-2 p-2 sm:p-4 bg-white rounded-xl shadow-lg border border-[#f3f4f6] w-full aspect-square max-w-[800px]"
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <GridBlock key={i} blockIndex={i} />
        ))}
      </div>
    </div>
  );
}
