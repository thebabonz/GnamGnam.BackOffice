import type { IconButtonProps } from '@mui/material/IconButton';

import IconButton from '@mui/material/IconButton';

import GenericIcon from 'src/design/components/GenericIcon';

// ----------------------------------------------------------------------

export function MenuButton({ sx, ...other }: IconButtonProps) {
  return (
    <IconButton sx={sx} {...other}>
      <GenericIcon icon="solar:hamburger-menu-line-duotone" width={24} />
    </IconButton>
  );
}
