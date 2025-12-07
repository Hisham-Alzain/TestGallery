import create from 'zustand';

export const useDescendantsStore = create((set) => ({
  descendants: [], // Initial empty array for descendants

  setDescendants: (descendants) => set({ descendants }),
}));
