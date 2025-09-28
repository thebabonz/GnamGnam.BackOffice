import { Card, Container, Grid, Stack, Typography } from '@mui/material';
import { useResponsive } from 'hooks/use-responsive';
import { ReactNode } from 'react';

type Props = {
  children?: ReactNode;
};

export default function FormCardActions({ children }: Props) {
  const mdUp = useResponsive('up', 'md');
  return (
    <Grid container>
      {mdUp && <Grid item md={4} />}
      <Grid
        item
        xs={12}
        md={8}
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'right' }}>
        {children}
      </Grid>
    </Grid>
  );
}
