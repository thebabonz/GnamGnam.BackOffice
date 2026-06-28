
import type { StackProps } from 'src/design';
import type { PaletteColorKey } from 'src/design/theme';

import BaseActionCardButton from './BaseActionCardButton';

// ----------------------------------------------------------------------

interface Props extends StackProps {
  icon?: string;
  title: string;
  selected?: string;
  onClick: () => void;
  color?: PaletteColorKey;
}

export default function ActionCardButton({
  title,
  selected,
  icon,
  onClick,
  color = 'primary',
}: Props) {
  return (
    <BaseActionCardButton
      title={selected ?? title}
      subtitle={selected ? title : undefined}
      icon={icon}
      variant='outlined'
      color={color}
      onClick={onClick}
    />
  );
}
