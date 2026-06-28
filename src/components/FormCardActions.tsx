import type { ReactNode } from 'react';

import { useResponsive } from 'src/hooks/use-responsive';

import {Grid} from 'src/design';

type Props = {
  children?: ReactNode;
};

export default function FormCardActions({ children }: Props) {
  const mdUp = useResponsive('up', 'md');
  return (
    <Grid container>
      {mdUp && <Grid size={{md: 4}}  />}
      <Grid
        size={{xs: 12, md: 8}}
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'right' }}>
        {children}
      </Grid>
    </Grid>
  );
}
