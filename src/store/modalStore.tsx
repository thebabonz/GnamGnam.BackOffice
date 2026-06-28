import type { ReactElement} from 'react';

import { create } from 'zustand';

type StateType = {
  modal: ReactElement | undefined;
  setModal: (m: ReactElement) => void;
  clearModal: () => void;
};

export const useModalStore = create<StateType>((set, get) => ({
  modal: undefined,
  setModal: (m: ReactElement) =>
    set(() => ({
        modal: m,
      })),
  clearModal: () =>
    set(() => ({
        modal: undefined,
      })),
}));
