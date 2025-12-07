import  create  from "zustand";

export type MainFiltersSlice = {
    checkedFilters: { [key: number]: boolean };
    setCheckedMainFilters: (id: number, isChecked: boolean) => void;
};

type SubFiltersSlice = {
    checkedFilters: { [key: number]: boolean };
    setCheckedSubFilters: (id: number, isChecked: boolean) => void;
};


export const useParentIDStore = create<FilterStore & MainFiltersSlice & SubFiltersSlice>((set) => ({
    selectedFilterIds: [],
    setSelectedFilterIds: (update) => set((state) => ({ selectedFilterIds: update(state.selectedFilterIds) })),
    selectedMainFilterIds: [],
    setSelectedMainFilterIds: (update) => set((state) => ({ selectedFilterIds: update(state.selectedFilterIds) })),
    selectedSubFilterIds: [],
    setSelectedSubFilterIds: (update) => set((state) => ({ selectedFilterIds: update(state.selectedFilterIds) })),
    checkedFilters: {},
    setCheckedFilters: (id, isChecked) => set((state) => {
        const newCheckedFilters = { ...state.checkedFilters, [id]: isChecked };

        // Check if the new state is different from the previous state
        if (JSON.stringify(newCheckedFilters) !== JSON.stringify(state.checkedFilters)) {
            return { checkedFilters: newCheckedFilters };
        }
        return state;
    }),
    checkedMainFilters: {},
    setCheckedMainFilters: (id, isChecked) => set((state) => {
        const newCheckedMainFilters = { ...state.checkedMainFilters, [id]: isChecked };
        if (JSON.stringify(newCheckedMainFilters) !== JSON.stringify(state.checkedMainFilters)) {
            return { checkedMainFilters: newCheckedMainFilters };
        }
        return state;
    }),
    checkedSubFilters: {},
    setCheckedSubFilters: (id, isChecked) => set((state) => {
        const newCheckedSubFilters = { ...state.checkedSubFilters, [id]: isChecked };
        if (JSON.stringify(newCheckedSubFilters) !== JSON.stringify(state.checkedSubFilters)) {
            return { checkedSubFilters: newCheckedSubFilters };
        }
        return state;
    }),
}));
