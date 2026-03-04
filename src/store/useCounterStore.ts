import { create } from "zustand";

interface CounterState {
  count: number;
  setCount: (value: number) => void;
}

const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  setCount: (value) => set({ count: value }),
}));

export default useCounterStore;
