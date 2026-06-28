import type { ObjectSchema } from 'yup';
import type { GenericModalPropsType } from 'src/components/common/modals/types';

import { object, string } from 'yup';

import { Stack } from 'src/design';
import { LoadingButton } from '@mui/lab';

import api from 'src/api';
import { useToastStore } from 'src/store/toastStore';
import { useTranslate, LangDictionaryEnum } from 'src/locales';
import { passwordSchema } from 'src/utilities/validationUtils';

import { InputTypeEnum } from 'src/types/form';

import Form from '../form/Form';
import Input from '../form/Input';
import GenericModal from './GenericModal';
import PasswordRequirements from '../PasswordRequirements';

type ChangePasswordType = {
  oldPWd: string;
  newPwd: string;
  newPwdConfirm: string;
};

type PropsType = GenericModalPropsType & {
  onClose: () => void;
};

export default function ChangePasswordModal({ onClose, ...modalProps }: PropsType) {
  const { t } = useTranslate();
  const { success, error: toastError } = useToastStore();

  return (
    <GenericModal title={t(LangDictionaryEnum.CHANGE_PWD_TITLE)} {...modalProps} onClose={onClose}>
      <Form<ChangePasswordType>
        onSubmit={(values) =>
          api.auth
            .changePassword(values.oldPWd, values.newPwd)
            .then(() => {
              onClose();
              success(t(LangDictionaryEnum.CHANGE_PWD_SUCCESS));
            })
            .catch(() => {})
        }
        validationSchema={() => validationSchema(t)}
        children={({ handleSubmit, submitting, values }) => (
          <Stack sx={{ textAlign: 'center' }}>
            <Stack spacing={3} alignItems="center">
              <>
                <Input
                  name="oldPWd"
                  type={InputTypeEnum.PASSWORD}
                  label={t(LangDictionaryEnum.CHANGE_PWD_FIELD_OLD_PSW)}
                />
                <Input
                  name="newPwd"
                  type={InputTypeEnum.PASSWORD}
                  label={t(LangDictionaryEnum.CHANGE_PWD_FIELD_NEW_PSW)}
                />
                <PasswordRequirements password={values.newPwd} />
                <Input
                  name="newPwdConfirm"
                  type={InputTypeEnum.PASSWORD}
                  label={t(LangDictionaryEnum.CHANGE_PWD_FIELD_PSW_CONFIRM)}
                />
                <LoadingButton
                  fullWidth
                  size="large"
                  type="submit"
                  variant="contained"
                  loading={submitting}
                  onClick={handleSubmit}
                >
                  {t(LangDictionaryEnum.CHANGE_PWD_BUTTON_SEND)}
                </LoadingButton>
              </>
            </Stack>
          </Stack>
        )}
      />
    </GenericModal>
  );
}

const validationSchema: (
  t: (s: string, placeholders?: Record<string, string | number>) => string
) => ObjectSchema<ChangePasswordType> = (
  t: (s: string, placeholders?: Record<string, string | number>) => string
) =>
  object().shape({
    oldPWd: string().required(t(LangDictionaryEnum.ERROR_OLD_PASSWORD_REQUIRED)),
    newPwd: passwordSchema(t).required(t(LangDictionaryEnum.ERROR_NEW_PASSWORD_REQUIRED)),
    newPwdConfirm: string()
      .required(t(LangDictionaryEnum.ERROR_NEW_PASSWORD_CONFIRM_REQUIRED))
      .test(
        'newPwdConfirm-matches-newPwd',
        t(LangDictionaryEnum.ERROR_NEW_PASSWORD_CONFIRM_MUST_MATCH),
        function (value) {
          const { newPwd } = this.parent;
          return value === newPwd;
        }
      ),
  });
