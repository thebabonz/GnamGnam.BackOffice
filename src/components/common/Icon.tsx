import { forwardRef } from 'react';
import { Icon as InIcon, IconifyIcon } from '@iconify/react';

import Box, { BoxProps } from '@mui/material/Box';

// ----------------------------------------------------------------------

interface Props extends BoxProps {
  icon: IconifyIcon | string;
}

export interface IconCommonProps extends Omit<BoxProps, 'ref' | 'target'> {}

const Icon = forwardRef<SVGElement, Props>(({ icon, width = 20, sx, ...other }, ref) => (
  <Box
    ref={ref}
    component={InIcon}
    className='component-iconify'
    icon={icon}
    sx={{ width, height: width, ...sx }}
    {...other}
  />
));

export default Icon;
