import type { Breakpoint } from 'src/design';
import type { HeaderSectionProps } from '../design/layout/core';
import type { NavItemProps, NavConfigType, NavSectionProps } from '../design/layout/components/nav-section';

import { merge } from 'lodash';
import { useBoolean } from 'minimal-shared/hooks';

import { useAuthStore } from 'src/store/authStore';
import { useSettingsStore } from 'src/store/settingsStore';
import { Box, Alert, useTheme, iconButtonClasses } from 'src/design';

import Logo from 'src/components/AppLogo';

import { HeaderSection } from '../design/layout/core';
import { VerticalDivider } from '../design/layout/dashboard';
import { NavMobile } from '../design/layout/dashboard/nav-mobile';
import { MenuButton } from '../design/layout/components/menu-button';
import { NavHorizontal } from '../design/layout/dashboard/nav-horizontal';
import { AccountDrawer } from '../design/layout/components/account-drawer';
import { dashboardNavColorVars } from '../design/layout/dashboard/css-vars';
import AccountPopover from 'src/design/layout/common/AccountPopover';

type Props = HeaderSectionProps & {
  layoutQuery?: Breakpoint;
  nav?: {
    data?: NavSectionProps['data'];
    config: NavConfigType;
  };
  account: {
    drawer: boolean;
  };
};

export default function Header({ layoutQuery = 'lg', nav, account, ...props }: Props) {
  const theme = useTheme();

  const { user } = useAuthStore();

  const settings = useSettingsStore();

  const navVars = dashboardNavColorVars(theme, settings.navColor, settings.navLayout);

  const { value: open, onFalse: onClose, onTrue: onOpen } = useBoolean();

  const navData = nav?.data ?? [];
  const navConfig = nav?.config ?? {};

  const canDisplayItemByRole = (allowedRoles: NavItemProps['allowedRoles']): boolean => !allowedRoles?.includes(user?.role ?? '');

  const headerSlotProps: HeaderSectionProps['slotProps'] = {
    container: {
      maxWidth: false,
      sx: {
        ...(settings.isNavVertical() && { px: { [layoutQuery]: 5 } }),
        ...(settings.isNavHorizontal() && {
          bgcolor: 'var(--layout-nav-bg)',
          height: { [layoutQuery]: 'var(--layout-nav-horizontal-height)' },
          [`& .${iconButtonClasses.root}`]: { color: 'var(--layout-nav-text-secondary-color)' },
        }),
      },
    },
  };

  const headerSlots: HeaderSectionProps['slots'] = {
    topArea: (
      <Alert severity="info" sx={{ display: 'none', borderRadius: 0 }}>
        This is an info Alert.
      </Alert>
    ),
    bottomArea: settings.isNavHorizontal() ? (
      <NavHorizontal data={navData} config={navConfig} layoutQuery={layoutQuery} cssVars={navVars.section} checkPermissions={canDisplayItemByRole} visible />
    ) : null,
    leftArea: (
      <>
        {/** @slot Nav mobile */}
        <MenuButton onClick={onOpen} sx={{ mr: 1, ml: -1, [theme.breakpoints.up(layoutQuery)]: { display: 'none' } }} />
        <NavMobile data={navData} config={navConfig} open={open} onClose={onClose} cssVars={navVars.section} checkPermissions={canDisplayItemByRole} visible />

        {/** @slot Logo */}
        {settings.isNavHorizontal() && (
          <Logo
            sx={{
              display: 'none',
              [theme.breakpoints.up(layoutQuery)]: { display: 'inline-flex' },
            }}
          />
        )}

        {/** @slot Divider */}
        {settings.isNavHorizontal() && <VerticalDivider sx={{ [theme.breakpoints.up(layoutQuery)]: { display: 'flex' } }} />}

        {/** @slot Workspace popover */}
        {/* <WorkspacesPopover
            data={_workspaces}
            sx={{ ...(isNavHorizontal && { color: 'var(--layout-nav-text-primary-color)' }) }}
          /> */}
      </>
    ),
    rightArea: (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0, sm: 0.75 } }}>
        {/** @slot Searchbar */}
        {/* <Searchbar data={navData} /> */}

        {/** @slot Language popover */}
        {/* <LanguagePopover data={allLangs} /> */}

        {/** @slot Notifications popover */}
        {/* <NotificationsDrawer data={_notifications} /> */}

        {/** @slot Contacts popover */}
        {/* <ContactsPopover data={_contacts} /> */}

        {/** @slot Settings button */}
        {/* <SettingsButton /> */}

        {/** @slot Account drawer / popover */}
        {account.drawer ? <AccountDrawer /> : <AccountPopover />}
      </Box>
    ),
  };

  return (
    <HeaderSection
      layoutQuery={layoutQuery}
      disableElevation={settings.isNavVertical()}
      {...props}
      slots={{ ...headerSlots, ...props?.slots }}
      slotProps={merge(headerSlotProps, props?.slotProps ?? {})}
      sx={props?.sx}
    />
  );
}
