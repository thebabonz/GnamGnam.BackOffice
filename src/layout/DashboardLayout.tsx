import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { usePathname } from 'src/routes/hooks';

import { LoadingScreen } from 'src/design/components/loading-screen';
import { DashboardLayout as InternalDashboardLayout } from 'src/design';

import getDashboardConfig from './getDashboardConfig';

export default function DashboardLayout() {
  const pathname = usePathname();
  const data = getDashboardConfig();

  return (
    <InternalDashboardLayout
      menu={{
        data,
        config: {
          expandable: false,
        },
      }}
      account={{
        drawer: true,
      }}
    >
      <Suspense key={pathname} fallback={<LoadingScreen />}>
        <Outlet />
      </Suspense>
    </InternalDashboardLayout>
  );
}

// function getFilteredNavData() {
//
//       const retFilteredItems = allMenuVoices.map((o) => {
//         o.items = o.items.filter(
//           (i) => (i.roles == null || i.roles.includes(user.role)) && i.visible,
//         );
//         return o;
//       });
//       const retFiltered = retFilteredItems.filter(
//         (o) => (o.roles == null || o.roles.includes(user.role)) && o.visible && o.items.length > 0,
//       );
// }
