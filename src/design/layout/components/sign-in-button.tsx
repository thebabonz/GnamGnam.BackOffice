import type { ButtonProps } from '@mui/material/Button';

import Button from '@mui/material/Button';

import RouterLink from 'src/routes/RouterLink';

import urlUtils from 'src/utilities/urlUtils';

// ----------------------------------------------------------------------

export function SignInButton({ sx, ...other }: ButtonProps) {
  return (
    <Button
      component={RouterLink}
      href={urlUtils.app.main()}
      variant="outlined"
      sx={sx}
      {...other}
    >
      Sign in
    </Button>
  );
}
