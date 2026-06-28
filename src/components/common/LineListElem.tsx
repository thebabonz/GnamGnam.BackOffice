import type { ReactNode } from 'react';

import { Stack } from 'src/design';
import { type Theme } from 'src/design';

import Icon from '../../design/components/GenericIcon';

type LineListElemPropsType = {
  icon: string;
  children: ReactNode;
  iconWidth?: number;
  iconColor?: string | ((theme: Theme) => readonly string[] | string | undefined);
};

const LineListElem = ({ icon, children, iconWidth = 24, iconColor = (theme: Theme) => theme.palette.common.black }: LineListElemPropsType) => (
  <Stack direction="row" spacing={2} alignItems="center">
    <Icon icon={icon} width={iconWidth} color={iconColor} />
    <div>{children}</div>
  </Stack>
);

export default LineListElem;
