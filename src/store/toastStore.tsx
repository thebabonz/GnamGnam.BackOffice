import { create } from 'zustand';
import { ReactElement, ReactNode } from 'react';
import { generateRandomId } from 'utilities/funcUtils';

type ToastOptionsType = {
  translate?: boolean;
  position?:
    | 'top-left'
    | 'top-center'
    | 'top-right'
    | 'bottom-left'
    | 'bottom-center'
    | 'bottom-right';
};

type ToastType = {
  id?: string;
  content: string;
  variant: 'default' | 'error' | 'success' | 'warning' | 'info';
  options?: ToastOptionsType;
};

type StateType = {
  messages: ToastType[];
  toast: (t: ToastType) => void;
  success: (msg: string, options?: ToastOptionsType) => void;
  warning: (msg: string, options?: ToastOptionsType) => void;
  info: (msg: string, options?: ToastOptionsType) => void;
  error: (msg: string, options?: ToastOptionsType) => void;
  removeToast: (id: string[]) => void;
};

export const useToastStore = create<StateType>((set, get) => ({
  messages: [],
  toast: (m: ToastType) =>
    set(() => {
      const oldMsgs = get().messages;
      if (m.id == null) {
        m.id = generateRandomId();
      }
      return {
        messages: [...oldMsgs, m],
      };
    }),
  success: (msg: string, options?: ToastOptionsType) => {
    get().toast({ content: msg, variant: 'success', options });
  },
  warning: (msg: string, options?: ToastOptionsType) => {
    return get().toast({ content: msg, variant: 'warning', options });
  },
  info: (msg: string, options?: ToastOptionsType) => {
    return get().toast({ content: msg, variant: 'info', options });
  },
  error: (msg: string, options?: ToastOptionsType) => {
    return get().toast({ content: msg, variant: 'error', options });
  },
  removeToast: (ids: string[]) =>
    set(() => {
      const oldMsgs = get().messages;
      for (const i in ids) {
        const id = ids[i];
        const idx = oldMsgs.findIndex((o) => o.id === id);
        if (idx > -1) {
          oldMsgs.splice(idx, 1);
        }
      }
      return {
        messages: [...oldMsgs],
      };
    }),
}));
