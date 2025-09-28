import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';
import Stack, { StackProps } from '@mui/material/Stack';

import Icon from './Icon';
import RouterLink from 'routes/RouterLink';
import CustomPopover, { usePopover } from './custom-popover';
import { Typography } from '@mui/material';
import Label from './Label';
import { ReactNode } from 'react';

// ----------------------------------------------------------------------

type Props = StackProps & {
  title: string;
  titleSuffix?: ReactNode;
  subtitle?: string;
  backLink: string;
};

export default function PageToolbar({
  title,
  titleSuffix,
  subtitle,
  backLink,
  sx,
  ...other
}: Props) {
  const popover = usePopover();

  return (
    <>
      <Stack
        spacing={3}
        direction={{ xs: 'column', md: 'row' }}
        sx={{
          mb: { xs: 3, md: 5 },
        }}>
        <Stack spacing={1} direction='row' alignItems='flex-start'>
          <IconButton component={RouterLink} href={backLink}>
            <Icon icon='eva:arrow-ios-back-fill' />
          </IconButton>

          <Stack spacing={0.5}>
            <Stack spacing={1} direction='row' alignItems='center'>
              <Typography variant='h4'> {title} </Typography>
              {titleSuffix}
            </Stack>

            {subtitle && (
              <Typography variant='body2' sx={{ color: 'text.disabled' }}>
                {subtitle}
              </Typography>
            )}
          </Stack>
        </Stack>

        {/* <Stack
          flexGrow={1}
          spacing={1.5}
          direction='row'
          alignItems='center'
          justifyContent='flex-end'>
          <Button
            color='inherit'
            variant='outlined'
            endIcon={<Icon icon='eva:arrow-ios-downward-fill' />}
            onClick={popover.onOpen}
            sx={{ textTransform: 'capitalize' }}>
            {status}
          </Button>

          <Button
            color='inherit'
            variant='outlined'
            startIcon={<Icon icon='solar:printer-minimalistic-bold' />}>
            Print
          </Button>

          <Button color='inherit' variant='contained' startIcon={<Icon icon='solar:pen-bold' />}>
            Edit
          </Button>
            </Stack>  */}
      </Stack>

      {/* <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow='top-right'
        sx={{ width: 140 }}>
        {statusOptions.map((option) => (
          <MenuItem
            key={option.value}
            selected={option.value === status}
            onClick={() => {
              popover.onClose();
              onChangeStatus(option.value);
            }}>
            {option.label}
          </MenuItem>
        ))}
      </CustomPopover> */}
    </>
  );
}
