import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Collapse from '@mui/material/Collapse';
import MenuItem from '@mui/material/MenuItem';
import { TableRow as MuiTableRow } from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';

import { ColumnDefType, RowActionType } from './types';
import Icon from '../Icon';
import CustomPopover, { usePopover } from '../custom-popover';
import { ConfirmDialog } from 'components/common/dialogs';
import { useMemo, useState } from 'react';

// ----------------------------------------------------------------------

type Props<T> = {
  rowKey: string;
  columns: ColumnDefType<T>[];
  row: T;
  actions: RowActionType<T>[] | ((row: T) => RowActionType<T>[]);
  expandable: boolean;
  selectable: boolean;
  selected?: boolean;
  onViewRow?: VoidFunction;
  onSelectRow?: VoidFunction;
  onDeleteRow?: VoidFunction;
};

export default function TableRow<T>({
  rowKey,
  columns,
  row,
  actions,
  expandable,
  selectable,
  selected,
  onViewRow,
  onSelectRow,
  onDeleteRow,
}: Props<T>) {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [collapse, setCollapse] = useState(false);

  const popover = usePopover();

  const innerActions: RowActionType<T>[] = useMemo(() => {
    if (typeof actions === 'function') {
      return actions(row);
    } else {
      return actions;
    }
  }, [actions, row]);
  const showExtraCel = useMemo(
    () => innerActions.length > 0 || expandable,
    [innerActions, expandable],
  );

  const renderPrimary = (
    <MuiTableRow hover selected={selected}>
      {selectable && (
        <TableCell padding='checkbox'>
          <Checkbox checked={selected} onClick={onSelectRow} />
        </TableCell>
      )}

      {columns.map((c) => (
        <TableCell key={'row-' + rowKey + '-' + c.id}>{c.render(row)}</TableCell>
      ))}

      {showExtraCel && (
        <TableCell align='right' sx={{ px: 1, whiteSpace: 'nowrap' }}>
          {expandable && (
            <IconButton
              color={collapse ? 'inherit' : 'default'}
              onClick={() => setCollapse((old) => !old)}
              sx={{
                ...(collapse && {
                  bgcolor: 'action.hover',
                }),
              }}>
              <Icon icon='eva:arrow-ios-downward-fill' />
            </IconButton>
          )}

          {innerActions.length > 0 && (
            <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
              <Icon icon='eva:more-vertical-fill' />
            </IconButton>
          )}
        </TableCell>
      )}
    </MuiTableRow>
  );

  const renderSecondary = expandable && (
    <MuiTableRow>
      <TableCell sx={{ p: 0, border: 'none' }} colSpan={8}>
        <Collapse in={collapse} timeout='auto' unmountOnExit sx={{ bgcolor: 'background.neutral' }}>
          <Stack component={Paper} sx={{ m: 1.5 }}>
            TO DO {/* HAI VINTO IL PREMIO */}
          </Stack>
        </Collapse>
      </TableCell>
    </MuiTableRow>
  );

  return (
    <>
      {renderPrimary}

      {renderSecondary}

      <CustomPopover
        open={popover.open}
        onClose={popover.onClose}
        arrow='right-top'
        sx={{ width: 140 }}>
        {innerActions.map((a) => (
          <MenuItem
            key={`action-${a.label}`}
            onClick={() => {
              // setShowConfirmDialog(true);
              a.onClick?.(row);
              popover.onClose();
            }}
            sx={a.sx}>
            {a.icon && <Icon icon={a.icon} />}
            {a.label}
          </MenuItem>
        ))}
      </CustomPopover>

      {/*  <ConfirmDialog
        open={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        title='Delete'
        content='Are you sure want to delete?'
        action={
          <Button variant='contained' color='error' onClick={onDeleteRow}>
            Delete
          </Button>
        }
      /> */}
    </>
  );
}
