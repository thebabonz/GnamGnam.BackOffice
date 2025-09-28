import { Stack } from '@mui/material';
import { useResponsive } from 'hooks/use-responsive';
import { ReactNode } from 'react';

type PropsType = {
  children: ReactNode;
};

export default function ActionCardStack({ children }: PropsType) {
  const lgUp = useResponsive('up', 'lg');
  return (
    <Stack spacing={2} direction={lgUp ? 'row' : 'column'}>
      {children}
    </Stack>
  );
}
