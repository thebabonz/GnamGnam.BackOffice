import { LoadingButton } from '@mui/lab';
import { Link, Stack, Typography } from '@mui/material';
import api from 'api';
import Icon from 'components/common/Icon';
import PasswordRequirements from 'components/common/PasswordRequirements';
import Form from 'components/common/form/Form';
import Input from 'components/common/form/Input';
import { LangDictionaryEnum, useTranslate } from 'locales';
import { Navigate, useNavigate } from 'react-router-dom';
import RouterLink from 'routes/RouterLink';
import { useAuthStore } from 'store/authStore';
import { useToastStore } from 'store/toastStore';
import { InputTypeEnum } from 'types/form';
import urlUtils from 'utilities/urlUtils';
import { passwordSchema } from 'utilities/validationUtils';
import { object, ObjectSchema, string } from 'yup';

export default () => {
  const { t } = useTranslate();
  const { user, setToken, setUser, logout } = useAuthStore();
  const { success } = useToastStore();
  const navigate = useNavigate();

  if (user == null) {
    return <Navigate to={urlUtils.auth.login()} />;
  }
  if (!user.hasTemporaryPsw) {
    return <Navigate to={urlUtils.app.main()} />;
  }

  return (
    <Form<any>
      onSubmit={(values) => {
        return api.auth.setCustomPassword(values.newPsw).then((res) => {
          if (res.accessToken) {
            setToken(res.accessToken, res.refreshToken);
            setUser(res.userData);
            success(t(LangDictionaryEnum.CHANGE_TMP_PWD_DONE_TITLE));
            navigate(urlUtils.app.main());
          }
        });
      }}
      validationSchema={() => validationSchema(t)}
      children={({ handleSubmit, submitting, values }) => (
        <>
          <Stack sx={{ textAlign: 'center', alignItems: 'center' }}>
            {/* <PasswordIcon sx={{ height: 96 }} /> */}

            <Stack spacing={1} sx={{ mt: 3, mb: 5 }}>
              <Typography variant='h3'>{t(LangDictionaryEnum.CHANGE_TMP_PWD_TITLE)}</Typography>

              <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                {t(LangDictionaryEnum.CHANGE_TMP_PWD_SUBTITLE)}
              </Typography>
            </Stack>

            <Stack spacing={3} alignItems='center' width={'25rem'}>
              <>
                <Input
                  name='newPsw'
                  type={InputTypeEnum.PASSWORD}
                  label={t(LangDictionaryEnum.CHANGE_TMP_PWD_FIELD_PSW)}
                />
                <PasswordRequirements password={values.newPsw} />
                <Input
                  name='newPswConfirm'
                  type={InputTypeEnum.PASSWORD}
                  label={t(LangDictionaryEnum.CHANGE_TMP_PWD_FIELD_PSW)}
                  /* label={t(LangDictionaryEnum.CHANGE_TMP_PWD_FIELD_PSW_CONFIRM)} */
                />
                <LoadingButton
                  fullWidth
                  size='large'
                  type='submit'
                  variant='contained'
                  loading={submitting}
                  onClick={handleSubmit}>
                  {t(LangDictionaryEnum.CHANGE_TMP_PWD_BUTTON_SEND)}
                </LoadingButton>
                <Link
                  onClick={() => logout()}
                  component={RouterLink}
                  href={urlUtils.auth.login()}
                  color='inherit'
                  variant='subtitle2'
                  sx={{
                    alignItems: 'center',
                    display: 'inline-flex',
                  }}>
                  <Icon icon='eva:arrow-ios-back-fill' width={16} />
                  {t(LangDictionaryEnum.CHANGE_TMP_PWD_DONE_LINK_LOGIN)}
                </Link>
              </>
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
