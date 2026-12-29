import { useState } from 'react';
import { createStore, useStore, type StateCreator } from 'zustand';

export const useLocalStore = <T extends object>(initialize: StateCreator<T>) => {
  const [store] = useState(() => createStore(initialize));
  return [useStore(store), store] as const;
};
