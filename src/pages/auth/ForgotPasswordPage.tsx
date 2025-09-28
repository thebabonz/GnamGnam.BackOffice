import { LoadingButton } from '@mui/lab';
import { Link, Stack, Typography } from '@mui/material';
import api from 'api';
import Icon from 'components/common/Icon';
import Form from 'components/common/form/Form';
import Input from 'components/common/form/Input';
import { LangDictionaryEnum, useTranslate } from 'locales';
import { useEffect, useState } from 'react';
import { Navigate, useOutletContext } from 'react-router-dom';
import RouterLink from 'routes/RouterLink';
import { useAuthStore } from 'store/authStore';
import { InputTypeEnum } from 'types/form';
import { UnauthPageContextType } from 'types/pages';
import urlUtils from 'utilities/urlUtils';
import { ObjectSchema, bool, object, string } from 'yup';

export default () => {
  const { t } = useTranslate();
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  const { init }: UnauthPageContextType = useOutletContext();
  useEffect(() => {
    init({ contentOnRight: false });
  }, []);

  useEffect(() => {
    setEmailSent(false);
  }, []);

  return (
    <Form<any>
      onSubmit={(values) => {
        return api.auth.forgotPassword(values.email).then(() => {
          setEmailSent(true);
        });
      }}
      validationSchema={() => validationSchema(t)}
      children={({ handleSubmit, submitting }) => (
        <>
          <Stack sx={{ textAlign: 'center' }}>
            {/* <PasswordIcon sx={{ height: 96 }} /> */}

            <Stack spacing={1} sx={{ mt: 3, mb: 5 }}>
              <Typography variant='h3'>
                {t(
                  emailSent
                    ? LangDictionaryEnum.FORGOT_PSW_SENT_TITLE
                    : LangDictionaryEnum.FORGOT_PSW_TITLE,
                )}
              </Typography>

              <Typography variant='body2' sx={{ color: 'text.secondary' }}>
                {t(
                  emailSent
                    ? LangDictionaryEnum.FORGOT_PSW_SENT_SUBTITLE
                    : LangDictionaryEnum.FORGOT_PSW_SUBTITLE,
                )}
              </Typography>
            </Stack>

            <Stack spacing={3} alignItems='center'>
              {!emailSent ? (
                <>
                  <Input
                    name='email'
                    type={InputTypeEnum.EMAIL}
                    label={t(LangDictionaryEnum.FORGOT_PSW_FIELD_EMAIL)}
                  />
                  <LoadingButton
                    fullWidth
                    size='large'
                    type='submit'
                    variant='contained'
                    loading={submitting}
                    onClick={handleSubmit}>
                    {t(LangDictionaryEnum.FORGOT_PSW_BUTTON_SEND)}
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
                    onClick={() => {
                      setEmail('');
                      setEmailSent(false);
                    }}
                    href={''}
                    color='inherit'
                    variant='subtitle2'
                    sx={{
                      alignItems: 'center',
                      display: 'inline-flex',
                    }}>
                    <Icon icon='eva:arrow-ios-back-fill' width={16} />
                    {t(LangDictionaryEnum.FORGOT_PSW_SENT_LINK_RESEND)}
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
    email: string().email(t(LangDictionaryEnum.ERROR_EMAIL_FORMAT)).required(),
  });
};
