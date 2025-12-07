import create from "zustand";

const useShowSideBar = create((set) => ({
  showDefault: true,
  setShowDefault: (value) => set({ showDefault: value })
}));

export default useShowSideBar;
