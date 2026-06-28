import type { JSX } from 'react';

import React, { useState } from 'react';

import { Button, useTheme } from 'src/design';
import { useModalStore } from 'src/store/modalStore';

import { ConfirmDialog } from 'src/components/common/dialogs';
import { InfoIcon, ErrorIcon, SuccessIcon, WarningIcon } from 'src/components/common/icons';

const createPromise = <T,>(): [Promise<T>, (value: T | PromiseLike<T>) => void] => {
  let resolver: (value: T | PromiseLike<T>) => void = () => {};
  return [
    new Promise<T>((resolve, reject) => {
      resolver = resolve;
    }),
    resolver,
  ];
};

type ConfirmationCmpPropsType = {
  content: string;
  resolve: (value: boolean | PromiseLike<boolean>) => void;
  options?: ModalOptionsPropsType;
};

type ModalOptionsPropsType = {
  mode?: 'success' | 'warning' | 'primary' | 'secondary' | 'error' | 'info';
  showIcon?: boolean;
  // btnConfirmSx: SxProps<Theme>;
};

const useConfirm = (
  title: string,
  actionTitle: string,
  modalFlowMode?: boolean,
  options?: ModalOptionsPropsType
): [(text: string) => Promise<boolean>, JSX.Element] => {
  const theme = useTheme();
  const { setModal, clearModal } = useModalStore();
  const [open, setOpen] = useState(false);
  const [resolver, setResolver] = useState<any>({ resolver: null });
  const [label, setLabel] = useState('');

  const getConfirmation = async (text: string) => {
    setLabel(text);

    const [promise, resolve] = await createPromise<boolean>();
    setResolver({ resolve });

    if (modalFlowMode) {
      setModal(ConfirmationCmp({ content: text, resolve, options }));
    } else {
      setOpen(true);
    }
    return promise;
  };

  const onClick = async (status: any, resolve: (value: boolean | PromiseLike<boolean>) => void) => {
    if (modalFlowMode) {
      clearModal();
    } else {
      setOpen(false);
    }
    resolve(status);
  };

  const ConfirmationCmp = (props?: ConfirmationCmpPropsType) => {
    function getTitleIcon(mode: 'success' | 'warning' | 'primary' | 'secondary' | 'error' | 'info' | undefined) {
      switch (mode) {
        case 'info':
          return <InfoIcon color={theme.palette.info.main} />;
        case 'success':
          return <SuccessIcon color={theme.palette.success.main} />;
        case 'warning':
          return <WarningIcon color={theme.palette.warning.main} />;
        case 'error':
          return <ErrorIcon color={theme.palette.error.main} />;
        case 'primary':
        case 'secondary':
        default:
          return undefined;
      }
    }

    const titleIcon = getTitleIcon(props?.options?.mode);

    return (
      <ConfirmDialog
        title={title}
        titleIcon={props?.options?.showIcon ? titleIcon : undefined}
        action={
          <Button variant="outlined" color={props?.options?.mode ?? 'primary'} onClick={() => onClick(true, props != null ? props.resolve : resolver.resolve)}>
            {actionTitle}
          </Button>
        }
        hideBackdrop={modalFlowMode ? true : false}
        content={modalFlowMode && props != null ? props.content : label}
        open={modalFlowMode ? true : open}
        onClose={() => onClick(false, props != null ? props.resolve : resolver.resolve)}
      />
    );
  };
  // const Confirmation = () => (
  //   <Dialog open={open}>
  //     <DialogContent>{label}</DialogContent>
  //     <DialogActions>
  //       <Button onClick={() => onClick(false)}> Cancel </Button>
  //       <Button onClick={() => onClick(true)}> OK </Button>
  //     </DialogActions>
  //   </Dialog>
  // );

  return [getConfirmation, <ConfirmationCmp content={label} resolve={resolver.resolve} />];
};

export default useConfirm;
