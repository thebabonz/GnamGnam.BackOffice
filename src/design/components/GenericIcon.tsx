import type { IconifyIcon } from '@iconify/react';

import { forwardRef } from 'react';
import { Icon as InIcon } from '@iconify/react';

import { Box, type BoxProps } from 'src/design';

// ----------------------------------------------------------------------

export interface GenericIconProps extends Omit<BoxProps, 'ref' | 'target'> {}

type Props = GenericIconProps & {
  icon: IconifyIcon | string;
};

const GenericIcon = forwardRef<SVGElement, Props>(({ icon, width = 20, sx, ...other }, ref) => (
  <Box
    ref={ref}
    component={InIcon}
    className="component-iconify"
    icon={icon}
    sx={{ width, height: width, ...sx }}
    /* {...other} */
  />
));

export default GenericIcon;
