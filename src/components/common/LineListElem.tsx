import { Stack, Theme } from '@mui/material';
import { ReactNode } from 'react';
import Icon from './Icon';

type LineListElemPropsType = {
  icon: string;
  children: ReactNode;
  iconWidth?: number;
  iconColor?: string | ((theme: Theme) => readonly string[] | string | undefined);
};

const LineListElem = ({
  icon,
  children,
  iconWidth = 24,
  iconColor = (theme: Theme) => theme.palette.common.black,
}: LineListElemPropsType) => {
  return (
    <Stack direction='row' spacing={2} alignItems={'center'}>
      <Icon icon={icon} width={iconWidth} color={iconColor} />
      <div>{children}</div>
    </Stack>
  );
};

export default LineListElem;
