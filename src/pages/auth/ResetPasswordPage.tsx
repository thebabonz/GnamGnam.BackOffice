import { LoadingButton } from '@mui/lab';
import { Link, Stack, Typography } from '@mui/material';
import api from 'api';
import Icon from 'components/common/Icon';
import PasswordRequirements from 'components/common/PasswordRequirements';
import Form from 'components/common/form/Form';
import Input from 'components/common/form/Input';
import { LangDictionaryEnum, useTranslate } from 'locales';
import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import RouterLink from 'routes/RouterLink';
import { useAuthStore } from 'store/authStore';
import { InputTypeEnum } from 'types/form';
import urlUtils from 'utilities/urlUtils';
import { passwordSchema } from 'utilities/validationUtils';
import { object, ObjectSchema, string } from 'yup';

export default () => {
  const { t } = useTranslate();
  const { tkn } = useParams();
  const navigate = useNavigate();
  const { user, setToken } = useAuthStore();
  const [newPsw, setNewPsw] = useState('');
  const [resetPswCompleted, setResetPswCompleted] = useState(false);
  const [resetPswError, setResetPswError] = useState(false);

  /* const onChangePswBtnClick = async () => {
    if (tkn != null) {
      await api.auth
        .resetPassword(tkn, newPsw)
        .then(() => {
          // MEMO: Torna al login
          setResetPswCompleted(true);
          navigate(urlUtils.auth.login());
        })
        .catch(() => setResetPswError(true));
    }
  }; */

  if (tkn == null) {
    return <Navigate to={urlUtils.auth.login()} />;
  }
  /* return (
    <div>
      RESET PASSWORD
      <input value={newPsw} onChange={(e) => setNewPsw(e.target.value)} />
      <button onClick={onChangePswBtnClick}>CHANGE</button>
    </div>
  ); */

  return (
    <Form<any>
      validationSchema={() => validationSchema(t)}
      onSubmit={async (values) => {
        if (tkn != null) {
          await api.auth
            .resetPassword(tkn, values.newPsw)
            .then(() => {
              // MEMO: Torna al login
              setResetPswCompleted(true);
              navigate(urlUtils.auth.login());
            })
            .catch(() => setResetPswError(true));
        }
      }}
      children={({ handleSubmit, submitting, values }) => (
        <>
          <Stack sx={{ textAlign: 'center' }}>
            {/* <PasswordIcon sx={{ height: 96 }} /> */}

            <Stack spacing={1} sx={{ mt: 3, mb: 5 }}>
              <Typography variant='h3'>
                {t(
                  resetPswCompleted
                    ? LangDictionaryEnum.RESET_PSW_DONE_TITLE
                    : LangDictionaryEnum.RESET_PSW_TITLE,
                )}
              </Typography>

              <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                {t(
                  resetPswCompleted
                    ? LangDictionaryEnum.RESET_PSW_DONE_SUBTITLE
                    : LangDictionaryEnum.RESET_PSW_SUBTITLE,
                )}
              </Typography>
            </Stack>

            <Stack spacing={3} alignItems='center'>
              {!resetPswCompleted ? (
                <>
                  <Input
                    name='newPsw'
                    type={InputTypeEnum.PASSWORD}
                    label={t(LangDictionaryEnum.RESET_PSW_FIELD_PSW)}
                  />
                  <PasswordRequirements password={values.newPsw} />
                  <Input
                    name='newPswConfirm'
                    type={InputTypeEnum.PASSWORD}
                    label={t(LangDictionaryEnum.RESET_PSW_FIELD_PSW_CONFIRM)}
                  />
                  <LoadingButton
                    fullWidth
                    size='large'
                    type='submit'
                    variant='contained'
                    loading={submitting}
                    onClick={handleSubmit}>
                    {t(LangDictionaryEnum.RESET_PSW_BUTTON_SEND)}
                  </LoadingButton>
                  <Link
                    component={RouterLink}
                    href={urlUtils.auth.login()}
                    color='inherit'
                    variant='subtitle2'
                    sx={{
                      alignItems: 'center',
                      display: 'inline-flex',
                    }}>
                    <Icon icon='eva:arrow-ios-back-fill' width={16} />
                    {t(LangDictionaryEnum.FORGOT_PSW_LINK_LOGIN)}
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    component={RouterLink}
                    href={urlUtils.auth.login()}
                    color='inherit'
                    variant='subtitle2'
                    sx={{
                      alignItems: 'center',
                      display: 'inline-flex',
                    }}>
                    <Icon icon='eva:arrow-ios-back-fill' width={16} />
                    {t(LangDictionaryEnum.RESET_PSW_DONE_LINK_LOGIN)}
                  </Link>
                </>
              )}
            </Stack>
          </Stack>
        </>
      )}
    />
  );
};

const validationSchema: (
  t: (s: string, placeholders?: Record<string, string | number>) => string,
) => ObjectSchema<any> = (
  t: (s: string, placeholders?: Record<string, string | number>) => string,
) => {
  return object().shape({
    newPsw: passwordSchema(t).required(t(LangDictionaryEnum.ERROR_NEW_PASSWORD_REQUIRED)),
    newPswConfirm: string()
      .required(t(LangDictionaryEnum.ERROR_NEW_PASSWORD_CONFIRM_REQUIRED))
      .test(
        'newPswConfirm-matches-newPsw',
        t(LangDictionaryEnum.ERROR_NEW_PASSWORD_CONFIRM_MUST_MATCH),
        function (value) {
          const { newPsw } = this.parent;
          return value === newPsw;
        },
      ),
  });
};
