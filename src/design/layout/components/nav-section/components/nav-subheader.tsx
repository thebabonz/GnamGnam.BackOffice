import type { ListSubheaderProps } from '@mui/material/ListSubheader';
import type { NavConfigType } from '../types';

import { mergeClasses } from 'minimal-shared/utils';

import { styled } from '@mui/material/styles';
import ListSubheader from '@mui/material/ListSubheader';

import GenericIcon from 'src/design/components/GenericIcon';

import { navSectionClasses } from '../styles';

// ----------------------------------------------------------------------

export type NavSubheaderProps = ListSubheaderProps & { open?: boolean; config: NavConfigType };

export const NavSubheader = styled(({ open, config, children, className, ...other }: NavSubheaderProps) => (
  <ListSubheader disableSticky component="div" {...other} className={mergeClasses([navSectionClasses.subheader, className])}>
    {config.expandable && <GenericIcon width={16} icon={open ? 'eva:arrow-ios-downward-fill' : 'eva:arrow-ios-forward-fill'} />}
    {children}
  </ListSubheader>
))(({ theme, config }) => ({
  ...theme.typography.overline,
  cursor: config.expandable ? 'pointer' : undefined,
  alignItems: 'center',
  position: 'relative',
  gap: theme.spacing(1),
  display: 'inline-flex',
  alignSelf: 'flex-start',
  color: 'var(--nav-subheader-color)',
  padding: theme.spacing(2, 1, 1, 1.5),
  fontSize: theme.typography.pxToRem(11),
  transition: theme.transitions.create(['color', 'padding-left'], {
    duration: theme.transitions.duration.standard,
  }),
  [`& .${'iconifyClasses.root'}`]: {
    // ???
    left: -4,
    opacity: 0,
    position: 'absolute',
    transition: theme.transitions.create(['opacity'], {
      duration: theme.transitions.duration.standard,
    }),
  },
  '&:hover': config.expandable && {
    paddingLeft: theme.spacing(2),
    color: 'var(--nav-subheader-hover-color)',
    [`& .${'iconifyClasses.root'}`]: { opacity: 1 }, // ???
  },
}));
