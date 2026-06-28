import type { Breakpoint } from '@mui/material/styles';
import type { MainSectionProps, HeaderSectionProps, LayoutSectionProps } from '../core';
import type { NavDataType, NavItemProps, NavConfigType, NavSectionProps } from '../components/nav-section';

import { useTheme } from '@mui/material/styles';

import { useAuthStore } from 'src/store/authStore';
import { useSettingsStore } from 'src/store/settingsStore';

import Header from '../../../layout/Header';
import { NavVertical } from './nav-vertical';
import { MainSection, layoutClasses, LayoutSection } from '../core';
// import { _account } from '../nav-config-account';
// import { _workspaces } from '../nav-config-workspace';
// import { navData as dashboardNavData } from '../nav-config-dashboard';
import { dashboardLayoutVars, dashboardNavColorVars } from './css-vars';

// ----------------------------------------------------------------------

type LayoutBaseProps = Pick<LayoutSectionProps, 'sx' | 'children' | 'cssVars'>;

export type DashboardLayoutProps = LayoutBaseProps & {
  menu: {
    data: NavDataType;
    config: NavConfigType;
  };
  account: {
    drawer: boolean;
  };
  layoutQuery?: Breakpoint;
  slotProps?: {
    header?: HeaderSectionProps;
    nav?: {
      data?: NavSectionProps['data'];
    };
    main?: MainSectionProps;
  };
};

export function DashboardLayout({ menu, account, sx, cssVars, children, slotProps, layoutQuery = 'lg' }: DashboardLayoutProps) {
  const theme = useTheme();

  const settings = useSettingsStore();
  const { user } = useAuthStore();

  const navVars = dashboardNavColorVars(theme, settings.navColor, settings.navLayout);

  const isNavMini = settings.isNavMini();
  const isNavHorizontal = settings.isNavHorizontal();

  const canDisplayItemByRole = (allowedRoles: NavItemProps['allowedRoles']): boolean => !allowedRoles?.includes(user?.role ?? '');

  const renderSidebar = () => (
    <NavVertical
      data={menu.data}
      config={menu.config}
      isNavMini={isNavMini}
      layoutQuery={layoutQuery}
      cssVars={navVars.section}
      visible
      checkPermissions={canDisplayItemByRole}
      onToggleNav={() => settings.setNavLayout(settings.navLayout === 'vertical' ? 'mini' : 'vertical')}
    />
  );

  const renderFooter = () => null;

  const renderMain = () => <MainSection {...slotProps?.main}>{children}</MainSection>;

  return (
    <LayoutSection
      /** **************************************
       * @Header
       *************************************** */
      headerSection={<Header nav={menu} account={account} />}
      /** **************************************
       * @Sidebar
       *************************************** */
      sidebarSection={isNavHorizontal ? null : renderSidebar()}
      /** **************************************
       * @Footer
       *************************************** */
      footerSection={renderFooter()}
      /** **************************************
       * @Styles
       *************************************** */
      cssVars={{ ...dashboardLayoutVars(theme), ...navVars.layout, ...cssVars }}
      sx={[
        {
          [`& .${layoutClasses.sidebarContainer}`]: {
            [theme.breakpoints.up(layoutQuery)]: {
              pl: isNavMini ? 'var(--layout-nav-mini-width)' : 'var(--layout-nav-vertical-width)',
              transition: theme.transitions.create(['padding-left'], {
                easing: 'var(--layout-transition-easing)',
                duration: 'var(--layout-transition-duration)',
              }),
            },
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {renderMain()}
    </LayoutSection>
  );
}
