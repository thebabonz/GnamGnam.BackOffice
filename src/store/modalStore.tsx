import { create } from 'zustand';
import { ReactElement, ReactNode } from 'react';

type StateType = {
  modal: ReactElement | undefined;
  setModal: (m: ReactElement) => void;
  clearModal: () => void;
};

export const useModalStore = create<StateType>((set, get) => ({
  modal: undefined,
  setModal: (m: ReactElement) =>
    set(() => {
      return {
        modal: m,
      };
    }),
  clearModal: () =>
    set(() => {
      return {
        modal: undefined,
      };
    }),
}));
