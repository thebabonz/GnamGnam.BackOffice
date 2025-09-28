import { Grid, MenuItem, Stack, Typography } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import api from 'api';
import { RenderHelpersPropsType } from 'components/common/form/Form';
import Input from 'components/common/form/Input';
import { t } from 'i18next';
import { LangDictionaryEnum, useTranslate } from 'locales';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { InputTypeEnum } from 'types/form';
import Select from 'components/common/form/Select';
import { useAuthStore } from 'store/authStore';

import { DatePicker } from '@mui/x-date-pickers';
import Icon from 'components/common/Icon';
import ServerSideSelect from 'components/common/form/SeverSideSelect';
import { AppUser } from 'types/user';

export const FAKE_NEW_ID = 'new';


type PropsType = {
  id?: string;
  helpers: RenderHelpersPropsType<AppUser>;
};

export default function AppUserFormContent({ id, helpers }: PropsType) {
  const { format } = useTranslate();
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isNew = useMemo(() => id == null, [id]);

  return (
    <Stack spacing={2.5}>
      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={6}>
          <Input
            name='name'
            type={InputTypeEnum.TEXT}
            label={t("Nome")}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <Input
            name='surname'
            type={InputTypeEnum.TEXT}
            label={t("Cognome")}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <Input
            name='email'
            type={InputTypeEnum.EMAIL}
            label={t("Email")}
          />
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={6}>
          <LoadingButton
            fullWidth
            color='inherit'
            size='large'
            type='submit'
            variant='contained'
            onClick={helpers.handleSubmit}
            loading={helpers.submitting}>
            {t("Salva")}
          </LoadingButton>
        </Grid>
      </Grid>
    </Stack>
  );
}
