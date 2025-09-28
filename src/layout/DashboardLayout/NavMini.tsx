import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

import { hideScroll } from 'theme/css';

import { NavSectionMini } from './nav-section';

import { useNavData } from './ConfigNavigation';
import NavToggleButton from '../common/NavToggleButton';
import { NAV } from '../constants';
import AppLogo from 'components/AppLogo';

import { useAuthStore } from 'store/authStore';
// ----------------------------------------------------------------------

export default function NavMini() {
  const { user } = useAuthStore();

  const navData = useNavData();

  return (
    <Box
      sx={{
        flexShrink: { lg: 0 },
        width: { lg: NAV.W_MINI },
      }}>
      <NavToggleButton
        sx={{
          top: 22,
          left: NAV.W_MINI - 12,
        }}
      />

      <Stack
        sx={{
          pb: 2,
          height: 1,
          position: 'fixed',
          width: NAV.W_MINI,
          borderRight: (theme) => `dashed 1px ${theme.palette.divider}`,
          ...hideScroll.x,
        }}>
        <AppLogo sx={{ mx: 'auto', my: 2 }} />

        <NavSectionMini
          data={navData}
          slotProps={{
            currentRole: user?.role,
          }}
        />
      </Stack>
    </Box>
  );
}
