"use client";

import { useMandalartStore } from "@/store/useMandalartStore";
import { useEffect, useRef, useState } from "react";

interface CellProps {
  index: number; // Global index (0-80)
  isCenter?: boolean;
  isCoreCenter?: boolean;
  placeholder?: string;
}

export default function Cell({ index, isCenter, isCoreCenter, placeholder }: CellProps) {
  const { data, updateCell } = useMandalartStore();
  const [value, setValue] = useState(data[index] || "");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Store 데이터 변경 시 로컬 상태 동기화
  useEffect(() => {
    setValue(data[index] || "");
  }, [data, index]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    updateCell(index, newValue);
  };

  // 배경색 로직
  let bgColor = "bg-white";
  if (isCoreCenter) bgColor = "bg-[#dbeafe] border-[#93c5fd]"; // bg-primary-100 border-primary-300
  else if (isCenter) bgColor = "bg-[#f3f4f6] border-[#d1d5db]"; // bg-gray-100 border-gray-300

  return (
    <div
      className={`relative w-full h-full min-h-[60px] sm:min-h-[80px] border border-[#e5e7eb] p-1 flex items-center justify-center ${bgColor}`}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleChange}
        className="w-full h-full text-center resize-none bg-transparent outline-none text-xs sm:text-sm overflow-hidden break-words leading-tight placeholder:text-[#9ca3af] placeholder:opacity-70"
        placeholder={placeholder}
        spellCheck={false}
      />
    </div>
  );
}
