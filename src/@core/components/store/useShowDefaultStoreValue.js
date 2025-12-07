import {create} from "zustand";

const useShowDefaultStoreValue = create((set) => ({
  showDefaultValue: true,
  setShowDefaultValue: (value) => set({ showDefaultValue: value })
}));

export default useShowDefaultStoreValue;
