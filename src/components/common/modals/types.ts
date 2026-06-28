export type GenericModalPropsType = {
  show?: boolean;
  className?: string; // MEMO: Necessario passare come parametro al GenericModal per la gestione automatica del modal flow
  onClose?: () => void;
  hideBackdrop?: boolean;
};

export type MessageBoxButtonType = {
  label: string;
  variant: string;
  onClick: () => void;
};

export enum ModalType {
  info = 'info',
  success = 'success',
  error = 'error',
  loading = 'loading',
  detail = 'detail',
}
