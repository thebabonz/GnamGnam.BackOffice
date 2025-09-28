import ModalFlowManager from 'components/common/ModalFlowManager';
import { useEffect, useState } from 'react';
import api from 'api';
import { useTranslate } from 'locales';
import ChangePasswordModal from 'components/common/modals/ChangePasswordModal';


const MODAL_IDX = {
  MAIN: 1,
};

interface PropsType {
  onClose?: () => any;
}

export default function ChangePasswordFlow({ onClose }: PropsType) {
  const { t } = useTranslate();
  const [modalShowed, setModalShowed] = useState<number | null>(MODAL_IDX.MAIN);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
  }, []);

  const handleOnClose = () => {
    onClose?.();
  };

  return (
    <ModalFlowManager
      showedIdx={modalShowed}
      modals={[
        {
          idx: MODAL_IDX.MAIN,
          element: <ChangePasswordModal onClose={handleOnClose} />,
        },
      ]}
    />
  );
}
