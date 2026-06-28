import type { ReactNode } from 'react';
import type { StackProps } from 'src/design';

import RouterLink from 'src/routes/RouterLink';

import { Stack, IconButton, Typography } from 'src/design';

import Icon from '../../design/components/GenericIcon';

// ----------------------------------------------------------------------

type Props = StackProps & {
  title: string;
  titleSuffix?: ReactNode;
  subtitle?: string;
  backLink: string;
};

export default function PageToolbar({ title, titleSuffix, subtitle, backLink, sx, ...other }: Props) {
  return (
    <>
      <Stack
        spacing={3}
        direction={{ xs: 'column', md: 'row' }}
        sx={{
          mb: { xs: 3, md: 5 },
        }}
      >
        <Stack spacing={1} direction="row" alignItems="flex-start">
          <IconButton component={RouterLink} href={backLink}>
            <Icon icon="eva:arrow-ios-back-fill" />
          </IconButton>

          <Stack spacing={0.5}>
            <Stack spacing={1} direction="row" alignItems="center">
              <Typography variant="h4"> {title} </Typography>
              {titleSuffix}
            </Stack>

            {subtitle && (
              <Typography variant="body2" sx={{ color: 'text.disabled' }}>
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
