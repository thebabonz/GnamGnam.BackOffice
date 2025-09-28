import { Container, Stack, Typography } from '@mui/material';
import { useResponsive } from 'hooks/use-responsive';
import { useTranslate } from 'locales';
import { ReactNode } from 'react';
import { useSettingsStore } from 'store/settingsStore';
import BreadcrumbNavigation from './page/BreadcrumbNavigation';

type Props = {
  title?: string;
  actions?: ReactNode;
  children?: ReactNode;
};

export default function PageContainer({ title, actions, children }: Props) {
  const { t } = useTranslate();
  const settings = useSettingsStore();
  const lgUp = useResponsive('up', 'lg');

  return (
    <Container maxWidth={settings.themeStretch ? false : 'xl'}>
      <Stack gap={2}>
        <Stack direction='row' alignItems={'center'}>
          <div style={{ flexGrow: 1 }}>
            <Stack gap={2} sx={{ paddingBottom: 2 }}>
              {title != null ? <Typography variant='h4'>{t(title)}</Typography> : undefined}
              <BreadcrumbNavigation />
            </Stack>
          </div>
          {actions}
        </Stack>
        <div>{children}</div>
      </Stack>
    </Container>
  );
}
