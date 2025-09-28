import { Button, ButtonProps, Theme, alpha, styled } from '@mui/material';

export const StyledButton = styled(Button)(
  ({
    theme,
    ownerState,
    ...props
  }: ButtonProps & {
    theme: Theme;
    ownerState: {
      soft: boolean;
    };
  }) => {
    const { variant, color } = props;
    const lightMode = theme.palette.mode === 'light';

    const filledVariant = variant === 'contained' && !ownerState.soft;

    const outlinedVariant = variant === 'outlined' && !ownerState.soft;

    const softVariant = variant === 'contained' && ownerState.soft;

    const softOutlinedVariant = variant === 'outlined' && ownerState.soft;

    const cmpColor = color == null || color === 'inherit' ? 'primary' : color;

    const defaultStyle = {
      ...(cmpColor === 'primary' && {
        // FILLED
        ...(filledVariant && {
          color: lightMode ? theme.palette.common.white : theme.palette.grey[800],
          backgroundColor: theme.palette.text.primary,
        }),
        // OUTLINED
        ...(outlinedVariant && {
          backgroundColor: 'transparent',
          color: theme.palette.text.primary,
          border: `2px solid ${theme.palette.text.primary}`,
        }),
        // SOFT
        ...(softVariant && {
          color: theme.palette.text.secondary,
          backgroundColor: alpha(theme.palette.grey[500], 0.16),
        }),
        // SOFT OUTLINED
        ...(softOutlinedVariant && {
          backgroundColor: 'transparent',
          color: alpha(theme.palette.grey[500], 0.16),
          border: `2px solid ${alpha(theme.palette.grey[500], 0.16)}`,
        }),
      }),
    };

    const colorStyle = {
      ...(color !== 'primary' && {
        // FILLED
        ...(filledVariant && {
          color: theme.palette[cmpColor].contrastText,
          backgroundColor: theme.palette[cmpColor].main,
        }),
        // OUTLINED
        ...(outlinedVariant && {
          backgroundColor: 'transparent',
          color: theme.palette[cmpColor].main,
          border: `2px solid ${theme.palette[cmpColor].main}`,
        }),
        // SOFT
        ...(softVariant && {
          color: theme.palette[cmpColor][lightMode ? 'dark' : 'light'],
          backgroundColor: `${alpha(theme.palette[cmpColor].main, 0.16)} !important`,
        }),
        // SOFT OUTLINED
        ...(softOutlinedVariant && {
          backgroundColor: 'transparent',
          color: theme.palette[cmpColor][lightMode ? 'dark' : 'light'],
          border: `2px solid ${alpha(theme.palette[cmpColor].main, 0.16)}`,
        }),
      }),
    };

    return {
      fontWeight: theme.typography.fontWeightBold,
      ...defaultStyle,
      ...colorStyle,
    };
  },
);
