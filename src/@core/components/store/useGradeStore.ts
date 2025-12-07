import {create} from 'zustand';

type GradeStore = {
  selectedGradeTags: number[];
  setSelectedGradeTags: (ids: number[]) => void;
};

export const useGradeStore = create<GradeStore>((set) => ({
  selectedGradeTags: [],
  setSelectedGradeTags: (ids) => set((state) => ({ selectedGradeTags: ids })),
}));