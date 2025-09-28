import { Backdrop } from '@mui/material';
import { useResponsive } from 'hooks/use-responsive';
import { ReactNode, useMemo } from 'react';
import React from 'react';
import { useModalStore } from 'store/modalStore';

type PropsType = {
  showedIdx: number | null;
  modals: ModalFlowElementPropsType[];
};
type ModalFlowElementPropsType = {
  idx: number;
  element: ReactNode;
};
export default ({ showedIdx, modals }: PropsType) => {
  const { modal } = useModalStore();
  const lgUp = useResponsive('up', 'lg');

  const globalModalShowed = useMemo(() => {
    return modal != null;
  }, [modal, lgUp]);

  return (
    <>
      {modal &&
        React.cloneElement(modal, {
          hideBackdrop: lgUp,
        })}
      {modals?.map((m) => (
        <div key={`modal-${m.idx}`} className='MODAL_START'>
          {React.Children.map(m.element, (child) => {
            const cloned = React.cloneElement(child as any, {
              className: `${
                (globalModalShowed && lgUp) || showedIdx !== m.idx ? 'modal_force_hide' : ''
              }`,
              hideBackdrop: true,
            });
            return cloned;
          })}
        </div>
      ))}
      {/* {<Backdrop open={(globalModalShowed && !lgUp) || showedIdx != null} sx={{ zIndex: 1102 }} />} */}
    </>
  );
};
