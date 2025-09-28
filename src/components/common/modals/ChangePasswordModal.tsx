import { Stack } from '@mui/material';
import api from 'api';
import GenericModal from 'components/common/modals/GenericModal';
import { GenericModalPropsType } from 'components/common/modals/types';
import { LangDictionaryEnum, useTranslate } from 'locales';
import { InputTypeEnum } from 'types/form';
import { LoadingButton } from '@mui/lab';
import { ObjectSchema, object, string } from 'yup';
import { passwordSchema } from 'utilities/validationUtils';
import { useToastStore } from 'store/toastStore';
import Form from 'components/common/form/Form';
import Input from 'components/common/form/Input';
import PasswordRequirements from 'components/common/PasswordRequirements';

type ChangePasswordType = {
  oldPwd: string;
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
    // TODO TRADUZIONI
    <GenericModal
      title={t(LangDictionaryEnum.CHANGE_TMP_PWD_TITLE)}
      {...modalProps}
      onClose={onClose}>
      <Form<ChangePasswordType>
        onSubmit={(values) => {
          return api.auth
            .changePassword(values.oldPwd, values.newPwd)
            .then(() => {
              onClose();
              success(t(LangDictionaryEnum.CHANGE_PWD_OK_MESSAGE));
            })
            .catch(() => {
              toastError(t(LangDictionaryEnum.CHANGE_PWD_KO_MESSAGE));
            });
        }}
        validationSchema={() => validationSchema(t)}
        children={({ handleSubmit, submitting, values }) => (
          <>
            <Stack sx={{ textAlign: 'center' }}>
              <Stack spacing={3} alignItems='center'>
                <>
                  <Input name='oldPwd' type={InputTypeEnum.PASSWORD} label={'Vecchia password'} />
                  <Input name='newPwd' type={InputTypeEnum.PASSWORD} label={'Nuova password'} />
                  <PasswordRequirements password={values.newPwd} />
                  <Input
                    name='newPwdConfirm'
                    type={InputTypeEnum.PASSWORD}
                    label={'Conferma nuova password'}
                  />
                  <LoadingButton
                    fullWidth
                    size='large'
                    type='submit'
                    variant='contained'
                    loading={submitting}
                    onClick={handleSubmit}>
                    {'Modifica'}
                  </LoadingButton>
                </>
              </Stack>
            </Stack>
          </>
        )}
      />
    </GenericModal>
  );
}

const validationSchema: (
  t: (s: string, placeholders?: Record<string, string | number>) => string,
) => ObjectSchema<ChangePasswordType> = (
  t: (s: string, placeholders?: Record<string, string | number>) => string,
) => {
  return object().shape({
    // TODO TRADUZIONI
    oldPwd: string().required('Per favore inserisci la vecchia password'),
    newPwd: passwordSchema(t).required(t(LangDictionaryEnum.ERROR_NEW_PASSWORD_REQUIRED))
    .test(
      'newPwd-not-equal-oldPwd',
      'La nuova password non può essere uguale alla vecchia password',
      function (value) {
        const { oldPwd } = this.parent;
        return value !== oldPwd;
      },
    ),
    newPwdConfirm: string()
      .required(t(LangDictionaryEnum.ERROR_NEW_PASSWORD_CONFIRM_REQUIRED))
      .test(
        'newPwdConfirm-matches-newPwd',
        t(LangDictionaryEnum.ERROR_NEW_PASSWORD_CONFIRM_MUST_MATCH),
        function (value) {
          const { newPwd } = this.parent;
          return value === newPwd;
        },
      ),
  });
};
