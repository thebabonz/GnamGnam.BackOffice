import type { RenderHelpersPropsType } from 'src/components/common/form/Form';

import { t } from 'i18next';
import { useMemo, useState } from 'react';

import { LoadingButton } from '@mui/lab';

import { Button, Grid, Stack, Typography } from 'src/design';
import { useTranslate } from 'src/locales';
import { useAuthStore } from 'src/store/authStore';

import Input from 'src/components/common/form/Input';

import { InputTypeEnum } from 'src/types/form';
import { AppUserRoleEnum, type AppUserType } from 'src/types/appUsers';

import LanguageSelection from '../common/form/LanguageSelection';
import Toggle from '../common/form/Toggle';

export const FAKE_NEW_ID = 'new';

type PropsType = {
  id?: string;
  helpers: RenderHelpersPropsType<AppUserType>;
};

export default function AppUserFormContent({ id, helpers }: PropsType) {
  const { format } = useTranslate();
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // const [visibleFlowsValues, setVisibleFlowsValues] = useState<PartialFlowTypeEnabledKeys>(
  //   {} as PartialFlowTypeEnabledKeys,
  // );
  const isNew = useMemo(() => id == null, [id]);

  const userRoles: AppUserRoleEnum[] = useMemo(() => Object.values(AppUserRoleEnum), [helpers?.values?.role]);

  return (
    <Stack spacing={2.5}>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Input name="name" type={InputTypeEnum.TEXT} label={t('Nome')} />
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Input name="email" type={InputTypeEnum.EMAIL} label={t('Email')} />
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <LanguageSelection name="language" label={t('Lingua')} />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant="subtitle1">{t('AI Tools')}</Typography>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Toggle name="aiToolsEnabled" label={t('AI Tools abilitati')} />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Toggle name="chatbotEnabled" label={t('Chatbot abilitato')} />
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Input name="monthlyCount" type={InputTypeEnum.NUMBER} label={t('Conteggio Mensile')} />
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Button fullWidth color="inherit" size="large" type="submit" variant="contained" onClick={helpers.handleSubmit} loading={helpers.submitting}>
            {t('Salva')}
          </Button>
        </Grid>
      </Grid>
    </Stack>
  );
}
