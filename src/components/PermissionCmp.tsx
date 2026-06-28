import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  permitted: boolean;
};

export default function PermissionCmp({ children, permitted }: Props) {
  if (!permitted) {
    return undefined;
  }

  return children;
}
