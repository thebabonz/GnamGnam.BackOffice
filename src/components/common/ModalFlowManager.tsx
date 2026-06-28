import type { ReactNode} from 'react';

import React, { useMemo } from 'react';

import { useResponsive } from 'src/hooks/use-responsive';

import { useModalStore } from 'src/store/modalStore';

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

  const globalModalShowed = useMemo(() => modal != null, [modal, lgUp]);

  return (
    <>
      {modal &&
        React.cloneElement(modal, {
          hideBackdrop: lgUp,
        } as any)}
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
