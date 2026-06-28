import type { RenderHelpersPropsType } from 'src/components/common/form/Form';

import { LoadingButton } from '@mui/lab';

import { useAuthStore } from 'src/store/authStore';
import { Grid, Stack, MenuItem } from 'src/design';
import { useTranslate, LangDictionaryEnum } from 'src/locales';
import { checkPermissionRelatioship } from 'src/utilities/authUtils';

import Input from 'src/components/common/form/Input';
import Select from 'src/components/common/form/Select';

import { InputTypeEnum } from 'src/types/form';
import { BoUserRoleEnum, type BoUserType, BO_USER_ROLES_LABELS } from 'src/types/boUsers';

export const FAKE_NEW_ID = 'new';

type PropsType = {
  id?: string;
  helpers: RenderHelpersPropsType<BoUserType>;
};

export default function BoUserFormContent({ id, helpers }: PropsType) {
  const { t } = useTranslate();
  const { user } = useAuthStore();

  return (
    <Stack spacing={2.5}>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Input name="name" label={t(LangDictionaryEnum.BO_USER_FIELD_NAME)} />
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Input name="surname" label={t(LangDictionaryEnum.BO_USER_FIELD_SURNAME)} />
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Input name="email" type={InputTypeEnum.EMAIL} label={t(LangDictionaryEnum.BO_USER_FIELD_EMAIL)} />
        </Grid>
      </Grid>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Select name="role" disabled={user?.id == id} label={t(LangDictionaryEnum.BO_USER_FIELD_ROLE)} value={helpers.values?.role ?? undefined}>
            {Object.values(BoUserRoleEnum)
              .filter((val) => checkPermissionRelatioship(user?.role, val) || user?.id == id)
              .map((val) => (
                <MenuItem key={val} value={val}>
                  {t(BO_USER_ROLES_LABELS[val])}
                </MenuItem>
              ))}
          </Select>
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <LoadingButton fullWidth color="inherit" size="large" type="submit" variant="contained" onClick={helpers.handleSubmit} loading={helpers.submitting}>
            {t(LangDictionaryEnum.BO_USER_SAVE_BUTTON)}
          </LoadingButton>
        </Grid>
      </Grid>
    </Stack>
  );
}
