import React, { useState } from 'react';
import { ConfirmDialog } from 'components/common/dialogs';
import { Grid, Dialog, DialogContent, DialogActions, Button } from '@mui/material';
import { useModalStore } from 'store/modalStore';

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
};

const useConfirm = (
  title: string,
  actionTitle: string,
  modalFlowMode?: boolean,
): [(text: string) => Promise<boolean>, JSX.Element] => {
  const { setModal, clearModal } = useModalStore();
  const [open, setOpen] = useState(false);
  const [resolver, setResolver] = useState<any>({ resolver: null });
  const [label, setLabel] = useState('');

  const getConfirmation = async (text: string) => {
    setLabel(text);

    const [promise, resolve] = await createPromise<boolean>();
    setResolver({ resolve });

    if (modalFlowMode) {
      setModal(ConfirmationCmp({ content: text, resolve: resolve }));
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

  const ConfirmationCmp = (props?: ConfirmationCmpPropsType) => (
    <ConfirmDialog
      title={title}
      action={
        <Button
          variant='outlined'
          color='primary'
          onClick={() => onClick(true, props != null ? props.resolve : resolver.resolve)}>
          {actionTitle}
        </Button>
      }
      hideBackdrop={modalFlowMode ? true : false}
      content={modalFlowMode && props != null ? props.content : label}
      open={modalFlowMode ? true : open}
      onClose={() => onClick(false, props != null ? props.resolve : resolver.resolve)}
    />
  );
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
