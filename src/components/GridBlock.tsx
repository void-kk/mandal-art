"use client";

import Cell from "./Cell";

interface GridBlockProps {
  blockIndex: number; // 0-8
}

export default function GridBlock({ blockIndex }: GridBlockProps) {
  const isCoreBlock = blockIndex === 4;

  // 목표 순서 매핑 (0~8 인덱스 -> 목표 번호)
  // 중앙(4)을 건너뛰고 순서대로 매핑
  const getGoalNumber = (index: number) => {
    if (index < 4) return index + 1;
    if (index > 4) return index; // 5->5, 6->6, ... 8->8 (실제로는 1~8개니까 index 그대로 쓰면 됨)
    return 0; // Center
  };

  return (
    <div
      className={`grid grid-cols-3 gap-0.5 sm:gap-1 p-0.5 sm:p-1 ${
        isCoreBlock ? "bg-[#eff6ff]/50" : "bg-[#f9fafb]/50"
      }`}
    >
      {Array.from({ length: 9 }).map((_, cellIndex) => {
        const globalIndex = blockIndex * 9 + cellIndex;
        const isCenter = cellIndex === 4;
        const isCoreCenter = isCoreBlock && isCenter;

        let placeholder = "";

        if (isCoreCenter) {
          placeholder = "최종 목표";
        } else if (isCoreBlock) {
          // Core Block의 주변 셀들 -> 목표 1~8
          placeholder = `목표 ${getGoalNumber(cellIndex)}`;
        } else if (isCenter) {
          // Side Block의 중앙 셀 -> 해당 블록의 목표 번호
          placeholder = `목표 ${getGoalNumber(blockIndex)}`;
        }

        return (
          <Cell
            key={globalIndex}
            index={globalIndex}
            isCenter={isCenter}
            isCoreCenter={isCoreCenter}
            placeholder={placeholder}
          />
        );
      })}
    </div>
  );
}
