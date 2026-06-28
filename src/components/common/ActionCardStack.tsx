import type { ReactNode } from 'react';

import { useResponsive } from 'src/hooks/use-responsive';

import { Stack } from 'src/design';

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
