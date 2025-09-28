import { Grid, MenuItem, Stack } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { RenderHelpersPropsType } from 'components/common/form/Form';
import Input from 'components/common/form/Input';
import { LangDictionaryEnum, useTranslate } from 'locales';
import { InputTypeEnum } from 'types/form';
import Select from 'components/common/form/Select';
import { BoUserCmp, UserRoleEnum } from 'types/user';
import { useAuthStore } from 'store/authStore';
import ServerSideSelect from 'components/common/form/SeverSideSelect';
import api from 'api';

export const FAKE_NEW_ID = 'new';

type PropsType = {
  id?: string;
  helpers: RenderHelpersPropsType<BoUserCmp>;
};

export default function BoUserFormContent({ id, helpers }: PropsType) {
  const { t } = useTranslate();
  const { user } = useAuthStore();

  return (
    <Stack spacing={2.5}>
      <Grid container spacing={2.5}>
        {/* <Grid item xs={12} lg={6}>
          <Input name='name' label={t("Nome")} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <Input name='surname' label={t("Cognome")} />
        </Grid> */}
        <Grid item xs={12} lg={6}>
          <Input
            name='email'
            type={InputTypeEnum.EMAIL}
            label={t("Email")}
          />
        </Grid>
      </Grid>
      {/* <Grid container spacing={2.5}>
        <Grid item xs={12} lg={6}>
          <Select
            name='role'
            disabled={user?.id == id}
            label={t(LangDictionaryEnum.BO_USER_FIELD_ROLE)}
            value={helpers.values?.role ?? undefined}>
            {USER_ROLES_OPTIONS_ARRAY.filter(
              (values) => checkPermissionRelatioship(user?.role, values.key) || user?.id == id,
            ).map((option) => (
              <MenuItem key={option.key} value={option.key}>
                {option.value}
              </MenuItem>
            ))}
          </Select>
        </Grid>
      </Grid> */}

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
