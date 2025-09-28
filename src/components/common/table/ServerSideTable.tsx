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
import { useEffect, useImperativeHandle, useMemo, useState } from 'react';
import Table from './Table';
import { Paginated } from 'types/common';
import { BasePaginatedRequestType } from 'api/common';
import React from 'react';

export interface IServerSideTable {
  refreshDataFromScratch(): void;
  refreshData(): void;
}

type PropsType<T> = {
  columns: ColumnDefType<T>[];
  actions?: RowActionType<T>[] | ((row: T) => RowActionType<T>[]);
  fetchApi: (data: any) => Promise<Paginated<T>>;
  rowIdKey?: string;
  selectable?: boolean;
  selected?: unknown[];
  onSelectedRowsChanged?: (selected: unknown[]) => void;
  filters?: BaseTableFilterType[];
  filtersVal?: Record<string, unknown[]>;
  onFilterChanged?: (id: string, value: T[]) => void;
  hideColumnHeaders?: boolean;
  dense?: boolean;
  defaultPageRows?: 5 | 10 | 25;
  searchableSelect?: SearchableSelectPropsType<T>;
};
function InternalServerSideTable<T>(
  {
    columns,
    actions,
    fetchApi,
    rowIdKey = 'id',
    selectable = false,
    selected = [],
    onSelectedRowsChanged,
    filters,
    filtersVal,
    onFilterChanged,
    hideColumnHeaders,
    dense = false,
    defaultPageRows = 5,
    searchableSelect,
  }: PropsType<T>,
  ref: React.ForwardedRef<IServerSideTable>,
) {
  useEffect(() => {
    setRowsPerPage(defaultPageRows);
  }, [defaultPageRows]);

  const [internalDense, setInternalDense] = useState<boolean>(dense);
  useEffect(() => {
    setInternalDense(dense);
  }, [dense]);

  const [order, setOrder] = useState<SortType>();
  const [orderBy, setOrderBy] = useState<string>();
  const [pageRows, setPageRows] = useState<T[]>([]);
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  const reloadData = () => {
    return internalReloadData(page, rowsPerPage, orderBy, order, filtersVal);
  };

  const reloadDataFromScratch = () => {
    return internalReloadData(0, rowsPerPage, orderBy, order, filtersVal);
  };

  useImperativeHandle(ref, () => ({
    refreshDataFromScratch() {
      console.log('Child Function reloadDataFromScratch Called');
      reloadDataFromScratch();
    },
    refreshData() {
      console.log('Child Function reloadData Called');
      reloadData();
    },
  }));

  const internalReloadData = (p: any, rPP: any, sB: any, sD: any, fVal: any) => {
    setLoading(true);
    return fetchApi({
      page: p,
      pageSize: rPP,
      sortBy: sB,
      sortDirection: sD,
      ...fVal,
    })
      .then((res) => {
        setPageRows(res.content);
        setTotalCount(res.totalCount);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    setPage(0);
  }, [rowsPerPage, filtersVal]);
  useEffect(() => {
    reloadData();
  }, [page, rowsPerPage, filtersVal]);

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

  return (
    <Table
      columns={columns}
      rows={pageRows}
      rowIdKey={rowIdKey}
      page={page}
      totalCount={totalCount}
      rowsPerPage={rowsPerPage}
      onPageChange={(p) => setPage(p)}
      onChangeRowsPerPage={(rpp) => {
        setPage(0);
        setRowsPerPage(rpp);
      }}
      order={order}
      orderBy={orderBy}
      onSort={onChangeSort}
      actions={actions}
      loading={loading}
      dense={internalDense}
      onChangeDense={(d) => setInternalDense(d)}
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
export default React.forwardRef(InternalServerSideTable);
