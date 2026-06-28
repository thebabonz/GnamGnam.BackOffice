import type { ColumnDefType } from './types';
import type { Theme, SxProps } from 'src/design';

import { Box, TableRow, Checkbox, TableCell, TableHead, TableSortLabel } from 'src/design';

// ----------------------------------------------------------------------

const visuallyHidden = {
  border: 0,
  margin: -1,
  padding: 0,
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  position: 'absolute',
  whiteSpace: 'nowrap',
  clip: 'rect(0 0 0 0)',
} as const;

// ----------------------------------------------------------------------

type Props<T> = {
  order?: 'asc' | 'desc';
  orderBy?: string;
  columns: ColumnDefType<T>[];
  selectable: boolean;
  rowCount?: number;
  numSelected?: number;
  onSort?: (id: string) => void;
  onSelectAllRows?: (checked: boolean) => void;
  sx?: SxProps<Theme>;
};

export default function TableHeadCustom<T>({ order, orderBy, rowCount = 0, columns, selectable, numSelected = 0, onSort, onSelectAllRows, sx }: Props<T>) {
  return (
    <TableHead sx={sx}>
      <TableRow>
        {onSelectAllRows && selectable && (
          <TableCell padding="checkbox">
            <Checkbox
              // indeterminate={!!numSelected && numSelected < rowCount}
              checked={!!rowCount && numSelected === rowCount}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => onSelectAllRows(event.target.checked)}
            />
          </TableCell>
        )}

        {columns.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.align || 'left'}
            sortDirection={orderBy === headCell.id ? order : false}
            sx={{
              width: headCell.width,
              minWidth: headCell.minWidth,
              cursor: headCell.sortable ? 'pointer' : '',
            }}
            onClick={() => (headCell.sortable ? onSort?.(headCell.id) : undefined)}
          >
            {headCell.sortable && order != null ? (
              <TableSortLabel hideSortIcon active={orderBy === headCell.id} direction={orderBy === headCell.id ? order : 'asc'}>
                {headCell.label}

                {orderBy === headCell.id ? <Box sx={{ ...visuallyHidden }}>{order === 'desc' ? 'sorted descending' : 'sorted ascending'}</Box> : null}
              </TableSortLabel>
            ) : (
              headCell.label
            )}
          </TableCell>
        ))}

        {/* Header per colonna azioni comuni*/}
        <TableCell />
      </TableRow>
    </TableHead>
  );
}
