// Tiny pub/sub so a university card can prefill the hero form without shared state.
type Listener = (university: string) => void;
const listeners = new Set<Listener>();

export const prefill = {
  subscribe(fn: Listener) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
  emit(university: string) {
    listeners.forEach((fn) => fn(university));
  },
};
