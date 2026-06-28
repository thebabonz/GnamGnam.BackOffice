import type { ObjectSchema } from 'yup';
import type { BoUserType } from 'src/types/boUsers';

import { object, string } from 'yup';
import { useNavigate } from 'react-router-dom';
import { useMemo, useState, useEffect } from 'react';

import { Stack, Typography } from 'src/design';

import api from 'src/api';
import urlUtils from 'src/utilities/urlUtils';
import { useToastStore } from 'src/store/toastStore';
import { getErrorMessage } from 'src/api/errorUtils';
import { useTranslate, LangDictionaryEnum } from 'src/locales';

import Form from 'src/components/common/form/Form';
import LoadingWrapper from 'src/components/common/LoadingWrapper';

import BoUserFormContent from './BoUserFormContent';

export const FAKE_NEW_ID = 'new';

type PropsType = {
  id?: string;
};

export default function BoUserForm({ id }: PropsType) {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslate();
  const { error: toastError } = useToastStore();

  const getInitFormData = () =>
    ({
      id: '',
      email: '',
      role: null,
    }) as BoUserType;

  const [formData, setFormData] = useState<BoUserType>(getInitFormData());

  const isNew = useMemo(() => id == null, [id]);

  useEffect(() => {
    if (isNew) {
      setFormData(getInitFormData());
    } else {
      setLoading(true);
      api.boUsers.getSingle(id!).then((res) => {
        setFormData({
          id: res.id,
          name: res.name,
          surname: res.surname,
          email: res.email,
          role: res.role,
        });
        setLoading(false);
      });
    }
  }, [id]);

  const onSubmit = async (values: BoUserType) => {
    try {
      const prom = isNew ? api.boUsers.add(values) : api.boUsers.edit(id!, values);
      await prom;

      navigate(urlUtils.app.boUsers.table());
    } catch (error) {
      toastError(getErrorMessage(error));
    }
  };

  const renderHead = (
    <Stack spacing={2} sx={{ mb: 5 }}>
      <Typography variant="h4">{isNew ? t(LangDictionaryEnum.BO_USER_SECTION_TITLE_NEW) : t(LangDictionaryEnum.BO_USER_SECTION_TITLE_EDIT)}</Typography>
    </Stack>
  );

  return (
    <LoadingWrapper loading={loading}>
      {renderHead}
      <Form<BoUserType> initialValues={formData} onSubmit={onSubmit} validationSchema={() => validationSchema(t)}>
        {(helpers) => <BoUserFormContent id={id} helpers={helpers} />}
      </Form>
    </LoadingWrapper>
  );
}

const validationSchema: (t: (s: string, placeholders?: Record<string, string | number>) => string) => ObjectSchema<BoUserType> = (
  t: (s: string, placeholders?: Record<string, string | number>) => string
) =>
  object().shape({
    name: string().required(t(LangDictionaryEnum.APP_USER_ERROR_FORM_NAME_REQUIRED)),
    surname: string().required(t(LangDictionaryEnum.APP_USER_ERROR_FORM_SURNAME_REQUIRED)),
    email: string().email().required(t(LangDictionaryEnum.APP_USER_ERROR_FORM_EMAIL_REQUIRED)),
    role: string().required(t(LangDictionaryEnum.APP_USER_ERROR_FORM_ROLE_REQUIRED)),
  }) as ObjectSchema<BoUserType>;
