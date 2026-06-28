import type { Theme } from 'src/design';

import { MaterialDesignContent } from 'notistack';

import { alpha, styled } from 'src/design';

// ----------------------------------------------------------------------

type PropsType = {
  theme: Theme;
};

export const StyledNotistack = styled(MaterialDesignContent)(({ theme }: PropsType) => {
  const lightMode = theme.palette.mode === 'light';

  return {
    '& #notistack-snackbar': {
      ...theme.typography.subtitle2,
      //...theme.typography.body2,
      padding: 0,
      flexGrow: 1,
      flexBasis: 0,
    },
    '&.notistack-MuiContent': {
      color: theme.palette.text.primary,
      boxShadow: theme.customShadows.z8,
      borderRadius: theme.shape.borderRadius,
      border: `solid 2px ${theme.palette.primary.main}`,
      padding: theme.spacing(0.5, 2, 0.5, 0.5),
      backgroundColor: theme.palette.background.paper,
      minHeight: 60,
    },
    '&.notistack-MuiContent-default': {
      padding: theme.spacing(1, 2, 1, 1),
      color: lightMode ? theme.palette.common.white : theme.palette.grey[800],
      backgroundColor: lightMode ? theme.palette.grey[800] : theme.palette.common.white,
    },
    '&.notistack-MuiContent-info': {
      border: `solid 2px ${theme.palette.info.main}`,
      // backgroundColor: theme.palette.info.lighter,
    },
    '&.notistack-MuiContent-success': {
      border: `solid 2px ${theme.palette.success.main}`,
      // backgroundColor: theme.palette.success.lighter,
    },
    '&.notistack-MuiContent-warning': {
      border: `solid 2px ${theme.palette.warning.main}`,
      // backgroundColor: theme.palette.warning.lighter,
    },
    '&.notistack-MuiContent-error': {
      border: `solid 2px ${theme.palette.error.main}`,
      // backgroundColor: theme.palette.error.lighter,
    },
  };
});

// ----------------------------------------------------------------------

type StyledIconProps = {
  color: 'info' | 'success' | 'warning' | 'error';
};

export const StyledIcon = styled('span')<StyledIconProps>(({ color, theme }) => ({
  width: 44,
  height: 44,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: theme.spacing(1.5),
  color: theme.palette[color].main,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette[color].main, 0.16),
}));
