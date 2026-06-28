import type { ReactNode } from 'react';

import { useResponsive } from 'src/hooks/use-responsive';

import { useTranslate } from 'src/locales';
import { Stack, Container, Typography } from 'src/design';
import { useSettingsStore } from 'src/store/settingsStore';

import BreadcrumbNavigation from './page/BreadcrumbNavigation';

type Props = {
  title?: string;
  actions?: ReactNode;
  children?: ReactNode;
  hideBreadcrumbs?: boolean;
};

export default function PageContainer({ title, actions, children, hideBreadcrumbs }: Props) {
  const { t } = useTranslate();
  const settings = useSettingsStore();
  const lgUp = useResponsive('up', 'lg');

  return (
    <Container
      maxWidth={!settings.compactLayout ? false : 'xl'}
      sx={{
        display: 'flex',
        flexGrow: 1,
      }}
    >
      <Stack gap={2} flexGrow={1}>
        {!hideBreadcrumbs && (
          <Stack direction="row" alignItems="center">
            <div style={{ flexGrow: 1 }}>
              <Stack gap={2} sx={{ paddingBottom: 2 }}>
                {title != null ? <Typography variant="h4">{t(title)}</Typography> : undefined}
                <BreadcrumbNavigation />
              </Stack>
            </div>
            {actions}
          </Stack>
        )}
        <Stack flexGrow={1} marginBottom={3}>
          {children}
        </Stack>
      </Stack>
    </Container>
  );
}
