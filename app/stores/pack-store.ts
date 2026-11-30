import { create } from "zustand";
import { persist } from "zustand/middleware";

type PackStore = {
    selectedProducts: string[];
    addProduct: (productId: string) => void;
    removeProduct: (productId: string) => void;
    clearProducts: () => void;
}


export const usePackStore = create<PackStore>()(
  persist(
    (set) => ({
      selectedProducts: [],

      addProduct: (productId) =>
        set((state) => {
          if (state.selectedProducts.includes(productId)) {
            return state;
          }

          return {
            selectedProducts: [...state.selectedProducts, productId],
          };
        }),

      removeProduct: (productId) =>
        set((state) => ({
          selectedProducts: state.selectedProducts.filter(
            (id) => id !== productId
          )
        })),

      clearProducts: () => set({ selectedProducts: [] }),
    }),
    {
      name: "pack-storage",
    }
  )
);