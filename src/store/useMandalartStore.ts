import { create } from "zustand";
import { persist } from "zustand/middleware";

interface MandalartState {
  data: string[]; // 9x9 = 81 cells
  updateCell: (index: number, value: string) => void;
  clearData: () => void;
}

export const useMandalartStore = create<MandalartState>()(
  persist(
    (set) => ({
      data: Array(81).fill(""),
      updateCell: (index, value) =>
        set((state) => {
          const newData = [...state.data];
          newData[index] = value;

          // 동기화 로직
          const gridIndex = Math.floor(index / 9);
          const cellIndex = index % 9;

          // Case 1: Core Grid (Center Block, gridIndex 4) 변경 시 -> Side Grid Center Cell 업데이트
          if (gridIndex === 4) {
            if (cellIndex !== 4) {
              // Core Grid의 Center Cell(4)이 아닌 경우만
              const targetGlobalIndex = cellIndex * 9 + 4;
              newData[targetGlobalIndex] = value;
            }
          }

          // Case 2: Side Grid Center Cell (cellIndex 4) 변경 시 -> Core Grid 해당 Cell 업데이트
          else if (cellIndex === 4) {
            // Core Grid의 해당 위치로 역방향 매핑
            const targetGlobalIndex = 4 * 9 + gridIndex;
            newData[targetGlobalIndex] = value;
          }

          return { data: newData };
        }),
      clearData: () => set({ data: Array(81).fill("") }),
    }),
    {
      name: "mandalart-storage",
    }
  )
);
