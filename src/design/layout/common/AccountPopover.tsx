import { useState } from 'react';
import { usePopover } from 'minimal-shared/hooks';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';

import { useRouter } from 'src/routes/hooks/use-router';

import { useAuthStore } from 'src/store/authStore';

import { CustomPopover } from 'src/design/components/custom-popover';
import ChangePasswordFlow from 'src/components/auth/ChangePasswordFlow';

import { AccountButton } from './AccountButton';

// ----------------------------------------------------------------------

export default function AccountPopover() {
  const router = useRouter();

  const { user, logout } = useAuthStore();

  const { open, anchorEl, onClose, onOpen } = usePopover();

  const handleLogout = async () => {
    try {
      await logout();
      onClose();
      router.replace('/');
    } catch (error) {
      console.error(error);
    }
  };

  const handleClickItem = (path: string) => {
    onClose();
    router.push(path);
  };

  const [showChangePswModal, setShowChangePswModal] = useState(false);

  const renderMenuActions = () => (
    <CustomPopover open={open} anchorEl={anchorEl} onClose={onClose} slotProps={{ paper: { sx: { p: 0, width: 200 } } }}>
      <Box sx={{ p: 2, pb: 1.5 }}>
        <Typography variant="subtitle2" noWrap>
          {user?.name}
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }} noWrap>
          {user?.email}
        </Typography>
      </Box>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <MenuItem
        onClick={() => {
          setShowChangePswModal(true);
          onClose();
        }}
        sx={{ m: 1 }}
      >
        Modifica password
      </MenuItem>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <Box sx={{ p: 1 }}>
        <Button fullWidth variant="soft" size="large" color="error" onClick={handleLogout} sx={{ display: 'block', textAlign: 'left' }}>
          Logout
        </Button>
      </Box>
    </CustomPopover>
  );

  return (
    <>
      <AccountButton
        onClick={onOpen}
        photoURL=""
        displayName={user?.name ?? ''}
        // sx={sx}
        // {...other}
      />

      {renderMenuActions()}
      {showChangePswModal && <ChangePasswordFlow onClose={() => setShowChangePswModal(false)} />}
    </>
  );
}
