import Box from '@mui/material/Box';

import Main from './DashboardLayout/Main.tsx';
import Header from './DashboardLayout/Header.tsx';
import NavMini from './DashboardLayout/NavMini.tsx';
import NavVertical from './DashboardLayout/NavVertical.tsx';
import NavHorizontal from './DashboardLayout/NavHorizontal.tsx';
import { useSettingsStore } from 'store/settingsStore.tsx';
import { useResponsive } from 'hooks/use-responsive.ts';
import { useState } from 'react';
import { Outlet } from 'react-router-dom';

// ----------------------------------------------------------------------

// eslint-disable-next-line @typescript-eslint/ban-types
type Props = {};

export default function DashboardLayout({}: Props) {
  const settings = useSettingsStore();
  const [menuOpened, setMenuOpened] = useState(false);

  const lgUp = useResponsive('up', 'lg');

  const isHorizontal = settings.themeLayout === 'horizontal';

  const isMini = settings.themeLayout === 'mini';

  const renderNavMini = <NavMini />;

  const renderHorizontal = <NavHorizontal />;

  const renderNavVertical = (
    <NavVertical openNav={menuOpened} onCloseNav={() => setMenuOpened(false)} />
  );

  if (isHorizontal) {
    return (
      <>
        <Header onOpenNav={() => setMenuOpened(true)} />

        {lgUp ? renderHorizontal : renderNavVertical}

        <Main>
          <Outlet />
        </Main>
      </>
    );
  }

  if (isMini) {
    return (
      <>
        <Header onOpenNav={() => setMenuOpened(true)} />

        <Box
          sx={{
            minHeight: 1,
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
          }}>
          {lgUp ? renderNavMini : renderNavVertical}

          <Main>
            <Outlet />
          </Main>
        </Box>
      </>
    );
  }

  return (
    <>
      <Header onOpenNav={() => setMenuOpened(true)} />

      <Box
        sx={{
          minHeight: 1,
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
        }}>
        {renderNavVertical}

        <Main>
          <Outlet />
        </Main>
      </Box>
    </>
  );
}
