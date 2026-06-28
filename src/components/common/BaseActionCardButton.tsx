import type { StackProps } from 'src/design';
import type { PaletteColorKey } from 'src/design/theme';

import { useResponsive } from 'src/hooks/use-responsive';

import { Stack, ListItemText } from 'src/design';

import Icon from 'src/design/components/GenericIcon';

// ----------------------------------------------------------------------

interface Props extends StackProps {
  variant?: 'outlined' | 'standard' | 'filled';
  icon?: string;
  title: string;
  subtitle?: string;
  onClick: () => void;
  color?: PaletteColorKey;
}

export default function BaseActionCardButton({ title, subtitle, icon, onClick, color = 'primary', variant = 'filled', sx, ...other }: Props) {
  const lgUp = useResponsive('up', 'lg');

  return (
    <Stack
      direction="row"
      alignItems="center"
      sx={{
        p: 3,
        borderRadius: 2,
        overflow: 'hidden',
        position: 'relative',
        color: variant === 'filled' ? 'common.white' : `${color}.dark`,
        bgcolor: variant === 'filled' ? `${color}.dark` : undefined,
        borderStyle: variant === 'outlined' ? `solid` : undefined,
        borderColor: variant === 'outlined' ? `${color}.dark` : undefined,
        borderWidth: (theme) => (variant === 'outlined' ? 1 : undefined),
        cursor: 'pointer',
        width: lgUp ? 300 : undefined,
        height: lgUp ? 200 : undefined,
        ...sx,
      }}
      onClick={onClick}
      {...other}
    >
      <ListItemText
        sx={{ ml: 3 }}
        primary={title}
        primaryTypographyProps={{
          typography: 'h4',
          component: 'span',
        }}
        secondary={subtitle}
        secondaryTypographyProps={{
          color: 'inherit',
          component: 'span',
          sx: { opacity: 0.64 },
          typography: 'subtitle2',
        }}
      />
      {icon && (
        <Icon
          icon={icon}
          sx={{
            width: 112,
            right: -32,
            height: 112,
            opacity: 0.15,
            position: 'absolute',
          }}
        />
      )}
    </Stack>
  );
}
