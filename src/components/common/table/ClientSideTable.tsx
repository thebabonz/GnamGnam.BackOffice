import {
  IconButton,
  TableBody,
  Table as MuiTable,
  Tabs,
  Tab,
  TableContainer,
  Tooltip,
  alpha,
} from '@mui/material';
import Icon from '../Icon';
import Scrollbar from '../Scrollbar';
import TableSelectedAction from './TableSelectedAction';
import TableHeadCustom from './TableHeadCustom';
import TableEmptyRows from './TableEmptyRows';
import TablePaginationCustom from './TablePaginationCustom';
import TableNoData from './TableNoData';
import { emptyRows } from './utils';
import {
  BaseTableFilterType,
  ColumnDefType,
  RowActionType,
  SearchableSelectPropsType,
  SortType,
} from './types';
import TableRow from './TableRow';
import { useEffect, useMemo, useState } from 'react';
import Table from './Table';

type PropsType<T> = {
  columns: ColumnDefType<T>[];
  rows: T[];
  actions?: RowActionType<T>[] | ((row: T) => RowActionType<T>[]);
  rowIdKey?: string;
  selectable?: boolean;
  selected?: unknown[];
  onSelectedRowsChanged?: (selected: unknown[]) => void;
  filters?: BaseTableFilterType[];
  filtersVal?: Record<string, unknown[]>;
  onFilterChanged?: (id: string, value: unknown[]) => void;
  hideColumnHeaders?: boolean;
  searchableSelect?: SearchableSelectPropsType<T>;
};

export default function ClientSideTable<T>({
  columns,
  rows,
  actions,
  rowIdKey = 'id',
  selectable = false,
  selected = [],
  onSelectedRowsChanged,
  filters,
  filtersVal,
  onFilterChanged,
  hideColumnHeaders,
  searchableSelect,
}: PropsType<T>) {
  const [dense, setDense] = useState<boolean>();

  const [order, setOrder] = useState<SortType>();
  const [orderBy, setOrderBy] = useState<string>();
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const [pageRows, setPageRows] = useState<T[]>([]);
  const [pageRowsBackup, setPageRowsBackup] = useState<T[]>([]);

  useEffect(() => {
    const r = rows;
    if (orderBy != null && order != null) {
      r.sort((a: any, b: any) => {
        const ascFunc = (b[orderBy] + '').localeCompare(a[orderBy] + '');
        const descFunc = (a[orderBy] + '').localeCompare(b[orderBy] + '');
        return order === 'asc' ? ascFunc : descFunc;
      });
    }

    const tmp = r.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
    console.log(
      'clientside row length',
      tmp.length,
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage,
    );
    setPageRows(tmp);
    setPageRowsBackup(tmp);
  }, [orderBy, order, rows.length, rowsPerPage, page]);

  const onChangeSort = (id: string) => {
    if (orderBy == id) {
      switch (order) {
        case 'asc':
          setOrder('desc');
          break;
        case 'desc':
          setOrder(undefined);
          break;
        default:
          setOrder('asc');
          break;
      }
    } else {
      setOrderBy(id);
      setOrder('asc');
    }
  };

  useEffect(() => {}, [orderBy, order]);

  return (
    <Table
      columns={columns}
      rows={pageRows}
      actions={actions}
      rowIdKey={rowIdKey}
      page={page}
      totalCount={rows.length}
      rowsPerPage={rowsPerPage}
      onPageChange={(p) => setPage(p)}
      onChangeRowsPerPage={(rpp) => {
        setPage(0);
        setRowsPerPage(rpp);
      }}
      order={order}
      orderBy={orderBy}
      onSort={onChangeSort}
      dense={dense}
      onChangeDense={(d) => setDense(d)}
      selectable={selectable}
      selected={selected}
      onSelectedRowsChanged={onSelectedRowsChanged}
      filters={filters}
      hideColumnHeaders={hideColumnHeaders}
      filtersVal={filtersVal}
      onFilterChanged={onFilterChanged}
      searchableSelect={searchableSelect}
    />
  );
}

/* function applyFilter<T>({
  rows,
  comparator,
  filters,
  dateError,
}: {
  rows: T[];
  comparator: (a: any, b: any) => number;
  filters: IOrderTableFilters;
  dateError: boolean;
}) {
  const { status, name, startDate, endDate } = filters;

  const stabilizedThis = inputData.map((el, index) => [el, index] as const);

  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });

  inputData = stabilizedThis.map((el) => el[0]);

  if (name) {
    inputData = inputData.filter(
      (order) =>
        order.orderNumber.toLowerCase().indexOf(name.toLowerCase()) !== -1 ||
        order.customer.name.toLowerCase().indexOf(name.toLowerCase()) !== -1 ||
        order.customer.email.toLowerCase().indexOf(name.toLowerCase()) !== -1
    );
  }

  if (status !== 'all') {
    inputData = inputData.filter((order) => order.status === status);
  }

  if (!dateError) {
    if (startDate && endDate) {
      inputData = inputData.filter((order) => isBetween(order.createdAt, startDate, endDate));
    }
  }

  return inputData;
}
 */
