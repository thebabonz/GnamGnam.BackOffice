import type React from 'react';
import type { SelectChangeEvent as muiSelectChangeEvent } from '@mui/material';

import {
  Box as MUIBox,
  Tab as MUITab,
  Fab as MUIFab,
  Link as MUILink,
  Chip as MUIChip,
  Tabs as MUITabs,
  Menu as MUIMenu,
  Card as MUICard,
  List as MUIList,
  Grid as MUIGrid,
  Stack as MUIStack,
  Paper as MUIPaper,
  Radio as MUIRadio,
  Alert as MUIAlert,
  Badge as MUIBadge,
  Table as MUITable,
  Button as MUIButton,
  Select as MUISelect,
  Switch as MUISwitch,
  Slider as MUISlider,
  AppBar as MUIAppBar,
  Drawer as MUIDrawer,
  Avatar as MUIAvatar,
  Dialog as MUIDialog,
  Divider as MUIDivider,
  Tooltip as MUITooltip,
  Toolbar as MUIToolbar,
  MenuList as MUIMenuList,
  MenuItem as MUIMenuItem,
  Checkbox as MUICheckbox,
  Snackbar as MUISnackbar,
  ListItem as MUIListItem,
  TableRow as MUITableRow,
  Skeleton as MUISkeleton,
  Container as MUIContainer,
  TextField as MUITextField,
  Accordion as MUIAccordion,
  TableBody as MUITableBody,
  TableCell as MUITableCell,
  TableHead as MUITableHead,
  FormGroup as MUIFormGroup,
  InputBase as MUIInputBase,
  ButtonBase as MUIButtonBase,
  Typography as MUITypography, 
  TypographyOwnProps as MUITypographyOwnProps,
  IconButton as MUIIconButton,
  RadioGroup as MUIRadioGroup,
  CardHeader as MUICardHeader,
  AvatarGroup as MUIAvatarGroup,
  ButtonGroup as MUIButtonGroup,
  FormControl as MUIFormControl,
  Breadcrumbs as MUIBreadcrumbs,
  CardContent as MUICardContent,
  CardActions as MUICardActions,
  DialogTitle as MUIDialogTitle,
  TableFooter as MUITableFooter,
  badgeClasses as muiBadgeClasses,
  ListItemIcon as MUIListItemIcon,
  ListItemText as MUIListItemText,
  Autocomplete as MUIAutocomplete,
  OutlinedInput as MUIOutlinedInput,
  DialogContent as MUIDialogContent,
  DialogActions as MUIDialogActions,
  svgIconClasses as muiSVGIconClasses,
  InputAdornment as MUIInputAdornment,
  FormHelperText as MUIFormHelperText,
  LinearProgress as MUILinearProgress,
  ListItemButton as MUIListItemButton,
  TableContainer as MUITableContainer,
  TableSortLabel as MUITableSortLabel,
  TablePagination as MUITablePagination,
  inputBaseClasses as muiInputBaseClasses,
  FormControlLabel as MUIFormControlLabel,
  CircularProgress as MUICircularProgress,
  AccordionSummary as MUIAccordionSummary,
  AccordionDetails as MUIAccordionDetails,
  ClickAwayListener as MUIClickAwayListener,
  iconButtonClasses as muiIconButtonClasses,
  avatarGroupClasses as muiAvatarGroupClasses,
} from '@mui/material';

// ------------------------------------------------------------
// Pattern richiesto: per ogni componente esportiamo i suoi props
// e re-esportiamo il componente originale con alias stabile.
// Esempio:
// export type BoxProps = React.ComponentProps<typeof MUIBox>;
// export const Box = MUIBox;
// ------------------------------------------------------------

export const badgeClasses = muiBadgeClasses;
export const svgIconClasses = muiSVGIconClasses;
export const inputBaseClasses = muiInputBaseClasses;

export type SelectChangeEvent = muiSelectChangeEvent;

// Layout
export type ClickAwayListenerProps = React.ComponentProps<typeof MUIClickAwayListener>;
export const ClickAwayListener = MUIClickAwayListener;

export type BoxProps = React.ComponentProps<typeof MUIBox>;
export const Box = MUIBox;

export type ContainerProps = React.ComponentProps<typeof MUIContainer>;
export const Container = MUIContainer;

export type StackProps = React.ComponentProps<typeof MUIStack>;
export const Stack = MUIStack;

export type GridProps = React.ComponentProps<typeof MUIGrid>;
export const Grid = MUIGrid;

export type PaperProps = React.ComponentProps<typeof MUIPaper>;
export const Paper = MUIPaper;

export type DividerProps = React.ComponentProps<typeof MUIDivider>;
export const Divider = MUIDivider;

// Typography
export type TypographyProps = React.ComponentProps<typeof MUITypography>;
export type TypographyOwnProps = MUITypographyOwnProps;
export const Typography = MUITypography;

export type LinkProps = React.ComponentProps<typeof MUILink>;
export const Link = MUILink;

export type SkeletonProps = React.ComponentProps<typeof MUISkeleton>;
export const Skeleton = MUISkeleton;

// Inputs
export type ButtonProps = React.ComponentProps<typeof MUIButton>;
export const Button = MUIButton;

export type FabProps = React.ComponentProps<typeof MUIFab>;
export const Fab = MUIFab;

export type ButtonBaseProps = React.ComponentProps<typeof MUIButtonBase>;
export const ButtonBase = MUIButtonBase;

export type IconButtonProps = React.ComponentProps<typeof MUIIconButton>;
export const IconButton = MUIIconButton;
export const iconButtonClasses = muiIconButtonClasses;

export type ButtonGroupProps = React.ComponentProps<typeof MUIButtonGroup>;
export const ButtonGroup = MUIButtonGroup;

export type TextFieldProps = React.ComponentProps<typeof MUITextField>;
export const TextField = MUITextField;

export type AutocompleteProps = React.ComponentProps<typeof MUIAutocomplete>;
export const Autocomplete = MUIAutocomplete;

export type OutlinedInputProps = React.ComponentProps<typeof MUIOutlinedInput>;
export const OutlinedInput = MUIOutlinedInput;

export type InputAdornmentProps = React.ComponentProps<typeof MUIInputAdornment>;
export const InputAdornment = MUIInputAdornment;

export type InputBaseProps = React.ComponentProps<typeof MUIInputBase>;
export const InputBase = MUIInputBase;

export type SelectProps = React.ComponentProps<typeof MUISelect>;
export const Select = MUISelect;

export type MenuItemProps = React.ComponentProps<typeof MUIMenuItem>;
export const MenuItem = MUIMenuItem;

export type MenuListProps = React.ComponentProps<typeof MUIMenuList>;
export const MenuList = MUIMenuList;

export type CheckboxProps = React.ComponentProps<typeof MUICheckbox>;
export const Checkbox = MUICheckbox;

export type RadioProps = React.ComponentProps<typeof MUIRadio>;
export const Radio = MUIRadio;

export type RadioGroupProps = React.ComponentProps<typeof MUIRadioGroup>;
export const RadioGroup = MUIRadioGroup;

export type FormControlProps = React.ComponentProps<typeof MUIFormControl>;
export const FormControl = MUIFormControl;

export type FormControlLabelProps = React.ComponentProps<typeof MUIFormControlLabel>;
export const FormControlLabel = MUIFormControlLabel;

export type FormHelperTextProps = React.ComponentProps<typeof MUIFormHelperText>;
export const FormHelperText = MUIFormHelperText;

export type FormGroupProps = React.ComponentProps<typeof MUIFormGroup>;
export const FormGroup = MUIFormGroup;

export type SwitchProps = React.ComponentProps<typeof MUISwitch>;
export const Switch = MUISwitch;

export type SliderProps = React.ComponentProps<typeof MUISlider>;
export const Slider = MUISlider;

export type ChipProps = React.ComponentProps<typeof MUIChip>;
export const Chip = MUIChip;

export type BadgeProps = React.ComponentProps<typeof MUIBadge>;
export const Badge = MUIBadge;
// Feedback
export type CircularProgressProps = React.ComponentProps<typeof MUICircularProgress>;
export const CircularProgress = MUICircularProgress;

export type LinearProgressProps = React.ComponentProps<typeof MUILinearProgress>;
export const LinearProgress = MUILinearProgress;

export type AlertProps = React.ComponentProps<typeof MUIAlert>;
export const Alert = MUIAlert;

export type SnackbarProps = React.ComponentProps<typeof MUISnackbar>;
export const Snackbar = MUISnackbar;

export type TooltipProps = React.ComponentProps<typeof MUITooltip>;
export const Tooltip = MUITooltip;

// Navigation
export type AppBarProps = React.ComponentProps<typeof MUIAppBar>;
export const AppBar = MUIAppBar;

export type ToolbarProps = React.ComponentProps<typeof MUIToolbar>;
export const Toolbar = MUIToolbar;

export type TabsProps = React.ComponentProps<typeof MUITabs>;
export const Tabs = MUITabs;

export type TabProps = React.ComponentProps<typeof MUITab>;
export const Tab = MUITab;

export type DrawerProps = React.ComponentProps<typeof MUIDrawer>;
export const Drawer = MUIDrawer;

export type MenuProps = React.ComponentProps<typeof MUIMenu>;
export const Menu = MUIMenu;

export type BreadcrumbsProps = React.ComponentProps<typeof MUIBreadcrumbs>;
export const Breadcrumbs = MUIBreadcrumbs;

// Surfaces & Content
export type CardProps = React.ComponentProps<typeof MUICard>;
export const Card = MUICard;

export type CardHeaderProps = React.ComponentProps<typeof MUICardHeader>;
export const CardHeader = MUICardHeader;

export type CardContentProps = React.ComponentProps<typeof MUICardContent>;
export const CardContent = MUICardContent;

export type CardActionsProps = React.ComponentProps<typeof MUICardActions>;
export const CardActions = MUICardActions;

export type AvatarProps = React.ComponentProps<typeof MUIAvatar>;
export const Avatar = MUIAvatar;

export type AvatarGroupProps = React.ComponentProps<typeof MUIAvatarGroup>;
export const AvatarGroup = MUIAvatarGroup;
export const avatarGroupClasses = muiAvatarGroupClasses;

export type ListProps = React.ComponentProps<typeof MUIList>;
export const List = MUIList;

export type ListItemProps = React.ComponentProps<typeof MUIListItem>;
export const ListItem = MUIListItem;

export type ListItemButtonProps = React.ComponentProps<typeof MUIListItemButton>;
export const ListItemButton = MUIListItemButton;

export type ListItemIconProps = React.ComponentProps<typeof MUIListItemIcon>;
export const ListItemIcon = MUIListItemIcon;

export type ListItemTextProps = React.ComponentProps<typeof MUIListItemText>;
export const ListItemText = MUIListItemText;

export type AccordionProps = React.ComponentProps<typeof MUIAccordion>;
export const Accordion = MUIAccordion;

export type AccordionSummaryProps = React.ComponentProps<typeof MUIAccordionSummary>;
export const AccordionSummary = MUIAccordionSummary;

export type AccordionDetailsProps = React.ComponentProps<typeof MUIAccordionDetails>;
export const AccordionDetails = MUIAccordionDetails;

// Dialogs
export type DialogProps = React.ComponentProps<typeof MUIDialog>;
export const Dialog = MUIDialog;

export type DialogTitleProps = React.ComponentProps<typeof MUIDialogTitle>;
export const DialogTitle = MUIDialogTitle;

export type DialogContentProps = React.ComponentProps<typeof MUIDialogContent>;
export const DialogContent = MUIDialogContent;

export type DialogActionsProps = React.ComponentProps<typeof MUIDialogActions>;
export const DialogActions = MUIDialogActions;

// Tables
export type TableProps = React.ComponentProps<typeof MUITable>;
export const Table = MUITable;

export type TableBodyProps = React.ComponentProps<typeof MUITableBody>;
export const TableBody = MUITableBody;

export type TableCellProps = React.ComponentProps<typeof MUITableCell>;
export const TableCell = MUITableCell;

export type TableContainerProps = React.ComponentProps<typeof MUITableContainer>;
export const TableContainer = MUITableContainer;

export type TableHeadProps = React.ComponentProps<typeof MUITableHead>;
export const TableHead = MUITableHead;

export type TableRowProps = React.ComponentProps<typeof MUITableRow>;
export const TableRow = MUITableRow;

export type TableFooterProps = React.ComponentProps<typeof MUITableFooter>;
export const TableFooter = MUITableFooter;

export type TablePaginationProps = React.ComponentProps<typeof MUITablePagination>;
export const TablePagination = MUITablePagination;

export type TableSortLabelProps = React.ComponentProps<typeof MUITableSortLabel>;
export const TableSortLabel = MUITableSortLabel;
