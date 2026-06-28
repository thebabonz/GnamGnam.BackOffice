import type { ObjectSchema } from 'yup';

import { object, string } from 'yup';
import { useState, useEffect } from 'react';

import RouterLink from 'src/routes/RouterLink';

import api from 'src/api';
import urlUtils from 'src/utilities/urlUtils';
import { Link, Stack, Button, Typography } from 'src/design';
import { useTranslate, LangDictionaryEnum } from 'src/locales';

import Form from 'src/components/common/form/Form';
import Input from 'src/components/common/form/Input';
import Icon from 'src/design/components/GenericIcon';

import { InputTypeEnum } from 'src/types/form';

export default () => {
  const { t } = useTranslate();
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  // const { init }: UnauthPageContextType = useOutletContext();
  // useEffect(() => {
  //   init({ contentOnRight: false });
  // }, []);

  useEffect(() => {
    setEmailSent(false);
  }, []);

  return (
    <Form<any>
      onSubmit={(values) =>
        api.auth.forgotPassword(values.email).then(() => {
          setEmailSent(true);
        })
      }
      validationSchema={() => validationSchema(t)}
      children={({ handleSubmit, submitting }) => (
        <Stack sx={{ textAlign: 'center' }}>
          {/* <PasswordIcon sx={{ height: 96 }} /> */}

          <Stack spacing={1} sx={{ mt: 3, mb: 5 }}>
            <Typography variant="h3">{t(emailSent ? LangDictionaryEnum.FORGOT_PSW_SENT_TITLE : LangDictionaryEnum.FORGOT_PSW_TITLE)}</Typography>

            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {t(emailSent ? LangDictionaryEnum.FORGOT_PSW_SENT_SUBTITLE : LangDictionaryEnum.FORGOT_PSW_SUBTITLE)}
            </Typography>
          </Stack>

          <Stack spacing={3} alignItems="center">
            {!emailSent ? (
              <>
                <Input name="email" type={InputTypeEnum.EMAIL} label={t(LangDictionaryEnum.FORGOT_PSW_FIELD_EMAIL)} />
                <Button fullWidth size="large" type="submit" variant="contained" loading={submitting} onClick={handleSubmit}>
                  {t(LangDictionaryEnum.FORGOT_PSW_BUTTON_SEND)}
                </Button>
                <Link
                  component={RouterLink}
                  href={urlUtils.auth.login()}
                  color="inherit"
                  variant="subtitle2"
                  sx={{
                    alignItems: 'center',
                    display: 'inline-flex',
                  }}
                >
                  <Icon icon="eva:arrow-ios-back-fill" width={16} />
                  {t(LangDictionaryEnum.FORGOT_PSW_LINK_LOGIN)}
                </Link>
              </>
            ) : (
              <Link
                component={RouterLink}
                onClick={() => {
                  setEmail('');
                  setEmailSent(false);
                }}
                href=""
                color="inherit"
                variant="subtitle2"
                sx={{
                  alignItems: 'center',
                  display: 'inline-flex',
                }}
              >
                <Icon icon="eva:arrow-ios-back-fill" width={16} />
                {t(LangDictionaryEnum.FORGOT_PSW_SENT_LINK_RESEND)}
              </Link>
            )}
          </Stack>
        </Stack>
      )}
    />
  );
};

const validationSchema: (t: (s: string, placeholders?: Record<string, string | number>) => string) => ObjectSchema<any> = (
  t: (s: string, placeholders?: Record<string, string | number>) => string
) =>
  object().shape({
    email: string().email(t(LangDictionaryEnum.ERROR_EMAIL_FORMAT)).required(),
  });
