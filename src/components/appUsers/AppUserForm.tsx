import type { ObjectSchema } from 'yup';

import { object, string } from 'yup';
import { useNavigate } from 'react-router-dom';
import { useMemo, useState, useEffect } from 'react';

import api from 'src/api';
import urlUtils from 'src/utilities/urlUtils';
import { Stack, Typography } from 'src/design';
import { useToastStore } from 'src/store/toastStore';
import { getErrorMessage } from 'src/api/errorUtils';
import { useTranslate, LangDictionaryEnum } from 'src/locales';

import Form from 'src/components/common/form/Form';
import LoadingWrapper from 'src/components/common/LoadingWrapper';

import { LanguageEnum, AppUserRoleEnum, type AppUserType } from 'src/types/appUsers';

import AppUserFormContent from './AppUserFormContent';

export const FAKE_NEW_ID = 'new';

type PropsType = {
  id?: string;
};

export default function AppUserForm({ id }: PropsType) {
  const { t } = useTranslate();
  const { error: toastError } = useToastStore();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const getInitFormData = (): AppUserType => ({
    id: '',
    name: '',
    email: '',
    role: AppUserRoleEnum.USER,
    language: LanguageEnum.ITA,
    aiToolsEnabled: false,
    chatbotEnabled: false,
    monthlyCount: 0,
  });

  const [formData, setFormData] = useState<AppUserType>(getInitFormData());

  const isNew = useMemo(() => id == null, [id]);

  useEffect(() => {
    if (isNew) {
      setFormData(getInitFormData());
    } else {
      setLoading(true);
      api.appUsers.getSingle(id!).then((res) => {
        setFormData({
          id: res.id,
          name: res.name,
          email: res.email,
          role: res.role || AppUserRoleEnum.USER,
          language: res.language,
          aiToolsEnabled: res.aiToolsEnabled,
          chatbotEnabled: res.chatbotEnabled,
          monthlyCount: res.monthlyCount,
        });
        setLoading(false);
      });
    }
  }, [id]);

  const onSubmit = async (values: AppUserType) => {
    try {
      const prom = isNew ? api.appUsers.add(values) : api.appUsers.edit(id!, values);
      await prom;
      navigate(urlUtils.app.appUsers.table());
    } catch (error) {
      toastError(getErrorMessage(error));
      console.error("Errore durante il salvataggio dell'utente", error);
    }
  };

  const renderHead = (
    <Stack spacing={2} sx={{ mb: 5 }}>
      <Typography variant="h4">{isNew ? t(LangDictionaryEnum.APP_USER_SECTION_TITLE_NEW) : t(LangDictionaryEnum.APP_USER_SECTION_TITLE_EDIT)}</Typography>
    </Stack>
  );

  return (
    <LoadingWrapper loading={loading}>
      {renderHead}
      <Form<AppUserType> initialValues={formData} onSubmit={onSubmit} validationSchema={() => validationSchema(t)}>
        {(helpers) => <AppUserFormContent helpers={helpers} />}
      </Form>
    </LoadingWrapper>
  );
}

const validationSchema: (t: (s: string, placeholders?: Record<string, string | number>) => string) => ObjectSchema<AppUserType> = (
  t: (s: string, placeholders?: Record<string, string | number>) => string
) =>
  object().shape({
    name: string().required(t(LangDictionaryEnum.APP_USER_ERROR_FORM_NAME_REQUIRED)),
    // surname: string().required(t(LangDictionaryEnum.APP_USER_ERROR_FORM_SURNAME_REQUIRED)),
    email: string().email(LangDictionaryEnum.APP_USER_ERROR_FORM_EMAIL_FORMAT).required(t(LangDictionaryEnum.APP_USER_ERROR_FORM_EMAIL_REQUIRED)),
    role: string().required(t(LangDictionaryEnum.APP_USER_ERROR_FORM_ROLE_REQUIRED)),
    language: string().required(t('Lingua richiesta')),
  }) as ObjectSchema<AppUserType>;
