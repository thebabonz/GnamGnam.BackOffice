import type { ObjectSchema} from 'yup';

import { object, string } from 'yup';
import { useNavigate } from 'react-router-dom';

import RouterLink from 'src/routes/RouterLink';

import api from 'src/api';
import settings from 'src/settings';
import urlUtils from 'src/utilities/urlUtils';
import { useAuthStore } from 'src/store/authStore';
import { useToastStore } from 'src/store/toastStore';
import { Link, Stack, Button, Typography } from 'src/design';
import { useTranslate, LangDictionaryEnum } from 'src/locales';

import Form from 'src/components/common/form/Form';
import Input from 'src/components/common/form/Input';

import { InputTypeEnum } from 'src/types/form';

type FormType = {
  email: string;
  password: string;
  remember: boolean;
};

export default () => {
  const { t } = useTranslate();
  const { setToken } = useAuthStore();
  const navigate = useNavigate();
  const { success, error: toastError } = useToastStore();

  const onSubmit = async (values: FormType, { setFieldError }: any) => api.auth
      .login(values.email, values.password)
      .then((res) => {
        setToken(res.accessToken, res.refreshToken);
      })
      .catch((res) => {
        const newFieldErrors: { email?: boolean; password?: boolean } = {};
        switch (res.response.data.errorCode) {
          case 100:
            toastError(t(LangDictionaryEnum.LOGIN_FIELD_EMAIL));
            setFieldError('email', t(LangDictionaryEnum.LOGIN_FIELD_EMAIL));
            break;
          case 102:
            toastError(t(LangDictionaryEnum.LOGIN_FIELD_PASSWORD));
            setFieldError('password', t(LangDictionaryEnum.LOGIN_FIELD_PASSWORD));
            break;
          default:
            toastError(t(LangDictionaryEnum.LOGIN_FIELD_GENERIC));
            break;
        }
      });
  const onForgotPswBtnClick = () => {
    navigate(urlUtils.auth.forgotPsw());
  };

  // const { init }: UnauthPageContextType = useOutletContext();
  // 
  // useEffect(() => {
  //   init({ contentOnRight: true, landingText: t(LangDictionaryEnum.LOGIN_LANDING_TEXT) });
  // }, []);

  const renderHead = (
    <Stack spacing={2} sx={{ mb: 5, alignItems: "center" }}>
      <Typography variant='h4'>{t(LangDictionaryEnum.LOGIN_TITLE)}</Typography>
    </Stack>
  );

  return (
    <>
      {/* <Helmet>
        <title> Login</title>
      </Helmet> */}

      {renderHead}
      <Form<any>
        initialValues={{
          email: settings.loginUsername ?? '',
          password: settings.loginPassword ?? '',
          remember: false,
        }}
        onSubmit={onSubmit}
        validationSchema={() => validationSchema(t)}>
        {({ handleSubmit, submitting, ...aaa }) => (
          <Stack spacing={2.5}>
            <Input
              name='email'
              type={InputTypeEnum.EMAIL}
              label={t(LangDictionaryEnum.LOGIN_LABEL_EMAIL)}
            />
            <Input
              name='password'
              label={t(LangDictionaryEnum.LOGIN_LABEL_PASSWORD)}
              type={InputTypeEnum.PASSWORD}
            />
            <Link
              variant='body2'
              component={RouterLink}
              href={urlUtils.auth.forgotPsw()}
              color='inherit'
              underline='always'
              sx={{ alignSelf: 'flex-end' }}>
              {t(LangDictionaryEnum.LOGIN_LINK_FORGOT_PASSWORD)}
            </Link>
            <Button
              fullWidth
              color='inherit'
              size='large'
              type='submit'
              variant='contained'
              onClick={handleSubmit}
              loading={submitting}>
              {t(LangDictionaryEnum.LOGIN_BUTTON_LOGIN)}
            </Button>
          </Stack>
        )}
      </Form>
    </>
  );
};

const validationSchema: (
  t: (s: string, placeholders?: Record<string, string | number>) => string,
) => ObjectSchema<any> = (
  t: (s: string, placeholders?: Record<string, string | number>) => string,
) => object().shape({
    email: string().email(t(LangDictionaryEnum.ERROR_EMAIL_FORMAT)).required(),
    password: string().required(),
  });
