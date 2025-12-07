import create from "zustand";

const useShowDefaultStore = create((set) => ({
  showDefault: true,
  setShowDefault: (value) => set({ showDefault: value })
}));

export default useShowDefaultStore;
