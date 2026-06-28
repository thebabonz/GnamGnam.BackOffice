import type { PropsWithChildren } from 'react';
import type { NavDataType, NavConfigType } from './components/nav-section';

import { DashboardLayout as InternalDashboardLayout } from 'src/design/layout/dashboard';

type Props = PropsWithChildren & {
  menu: {
    data: NavDataType;
    config?: NavConfigType;
  };
  account: {
    drawer: boolean;
  };
};

export default function DashboardLayout({ menu, account, children }: Props) {
  return (
    <InternalDashboardLayout menu={{ ...menu, config: menu.config ?? {} }} account={account}>
      {children}
    </InternalDashboardLayout>
  );
}
