import { Card, Container, Grid, Stack, Typography } from '@mui/material';
import { useResponsive } from 'hooks/use-responsive';
import { ReactNode } from 'react';

type Props = {
  children?: ReactNode;
};

export default function FormCard({ children }: Props) {
  const mdUp = useResponsive('up', 'md');
  return <Card sx={{ padding: 2 }}>{children}</Card>;
}
