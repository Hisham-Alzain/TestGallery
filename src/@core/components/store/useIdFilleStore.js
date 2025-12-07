import {createStore} from 'zustand';

const useIdFileStore = createStore((set) => ({
  id: null,
  setID: (newID) => set({ id: newID }),
}));

export default useIdFileStore;
