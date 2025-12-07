import create from "zustand";

const useDisableGradeFilter = create((set) => ({
  showDefault: true,
  setShowDefault: (value) => set({ showDefault: value })
}));

export default useDisableGradeFilter;
