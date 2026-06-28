import type { ReactNode } from 'react';

import { useResponsive } from 'src/hooks/use-responsive';

import { Card } from 'src/design';

type Props = {
  children?: ReactNode;
};

export default function FormCard({ children }: Props) {
  const mdUp = useResponsive('up', 'md');
  return <Card sx={{ padding: 2 }}>{children}</Card>;
}
