import type { ObjectSchema } from 'yup';
import type { TemplateType } from 'src/types/template';

import { object, string } from 'yup';
import { useNavigate } from 'react-router-dom';
import { useMemo, useState, useEffect } from 'react';

import { Stack, Typography } from '@mui/material';

import api from 'src/api';
import { useTranslate } from 'src/locales';
import urlUtils from 'src/utilities/urlUtils';

import Form from 'src/components/common/form/Form';
import LoadingWrapper from 'src/components/common/LoadingWrapper';

import ReportTemplateFormContent from './ReportTemplateFormContent';

export const FAKE_NEW_ID = 'new';

type PropsType = {
  id?: string;
};

export default function ReportTemplateForm({ id }: PropsType) {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslate();

  const getInitFormData = () =>
    ({
      id: '',
      type: '',
      file: undefined,
    }) as TemplateType;

  const [formData, setFormData] = useState<TemplateType>(getInitFormData());

  const isNew = useMemo(() => id == null, [id]);

  useEffect(() => {
    if (isNew) {
      setFormData(getInitFormData());
    } else {
      setLoading(true);
      api.templates.getSingle(id!).then((res) => {
        setFormData({
          id: res.id,
          type: res.type,
          file: res.file,
        });
        setLoading(false);
      });
    }
  }, [id]);

  const onSubmit = async (values: TemplateType) => {
    try {
      const prom = isNew ? api.templates.add(values) : api.templates.edit(id!, values);
      await prom;
      navigate(urlUtils.app.templates.table());
    } catch (error) {
      console.error("Errore durante il salvataggio dell'utente BO", error);
    }
  };

  const renderHead = (
    <Stack spacing={2} sx={{ mb: 5 }}>
      <Typography variant="h4">{isNew ? t('Nuovo template') : t('Modifica template')}</Typography>
    </Stack>
  );

  return (
    <LoadingWrapper loading={loading}>
      {renderHead}
      <Form<TemplateType> initialValues={formData} onSubmit={onSubmit} validationSchema={() => validationSchema(t)}>
        {(helpers) => <ReportTemplateFormContent id={id} helpers={helpers} />}
      </Form>
    </LoadingWrapper>
  );
}

const validationSchema: (t: (s: string, placeholders?: Record<string, string | number>) => string) => ObjectSchema<TemplateType> = (
  t: (s: string, placeholders?: Record<string, string | number>) => string
) =>
  object().shape({
    type: string().required(t('Campo richiesto')),
    file: object().required(t('Campo richiesto')),
  }) as unknown as ObjectSchema<TemplateType>;
