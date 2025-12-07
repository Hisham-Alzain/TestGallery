import {create} from 'zustand';

export const useGradeStore = create((set) => ({
  selectedGradeTags: [],
  setSelectedGradeTags: (ids) => set((state) => ({ selectedGradeTags: ids })),
}));