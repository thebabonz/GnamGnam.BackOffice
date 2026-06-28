import type { Paginated } from 'src/types/common';
import type { SortType, ColumnDefType, RowActionType, BaseTableFilterType, SearchableSelectPropsType } from './types';

import React, { useState, useEffect, useImperativeHandle } from 'react';

import { convertParameterSortField } from 'src/utilities/funcUtils';

import Table from './Table';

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
  rowDisabled?: (row: T) => boolean;
  hideSelectedLabel?: boolean;
  selected?: unknown[] | ((row: T) => boolean);
  canSelectRow?: (selected: unknown, selectedRow: T, newVal: boolean) => boolean;
  onSelectedRowsChanged?: (selected: unknown[], selectedRows: T[]) => void;
  multirowsActions?: RowActionType<T[]>[] | ((selected: any[]) => RowActionType<T[]>[]);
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
    rowDisabled,
    selectable = false,
    hideSelectedLabel = false,
    selected = [],
    canSelectRow,
    onSelectedRowsChanged,
    multirowsActions,
    filters,
    filtersVal,
    onFilterChanged,
    hideColumnHeaders,
    dense = false,
    defaultPageRows = 5,
    searchableSelect,
  }: PropsType<T>,
  ref: React.ForwardedRef<IServerSideTable>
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

  const reloadData = () => internalReloadData(page, rowsPerPage, orderBy, order, filtersVal);

  const reloadDataFromScratch = () => internalReloadData(0, rowsPerPage, orderBy, order, filtersVal);

  useImperativeHandle(ref, () => ({
    refreshDataFromScratch() {
      reloadDataFromScratch();
    },
    refreshData() {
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
      setOrderBy(convertParameterSortField(id));
      setOrder('asc');
    }
    internalReloadData(page, rowsPerPage, convertParameterSortField(id), order, filtersVal);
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
      hideSelectedLabel={hideSelectedLabel}
      selected={selected}
      canSelectRow={canSelectRow}
      rowDisabled={rowDisabled}
      onSelectedRowsChanged={onSelectedRowsChanged}
      multirowsActions={multirowsActions}
      filters={filters}
      hideColumnHeaders={hideColumnHeaders}
      filtersVal={filtersVal}
      onFilterChanged={(id: string, value: T[]) => {
        if (onFilterChanged != null) {
          setPage(0);
          onFilterChanged(id, value);
        }
      }}
      searchableSelect={searchableSelect}
    />
  );
}
export default React.forwardRef(InternalServerSideTable);
