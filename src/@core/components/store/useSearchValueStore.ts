import {createStore} from 'zustand';

const useSearchValueStore = createStore((set) => ({
  name: "",
  setValue: (value) => set({ name: value }),
}));

export default useSearchValueStore;
