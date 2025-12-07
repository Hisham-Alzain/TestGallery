import create from "zustand";

const useDownload = create((set) => ({
  showDefault: true,
  setShowDefault: (value) => set({ showDefault: value })
}));

export default useDownload;
