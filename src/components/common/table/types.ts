import type { ReactNode } from 'react';
import type { Theme, SxProps } from 'src/design';
import type { Paginated } from 'src/types/common';
import type { PaletteColorKey } from 'src/design/theme';
import type { BasePaginatedRequestType } from 'src/api/common';

export type SortType = 'desc' | 'asc' | undefined;

export type ColumnDefType<T> = {
  id: string;
  label?: string;
  width?: number | string;
  minWidth?: number | string;
  align?: 'center' | 'left' | 'right' | 'justify' | 'inherit';
  render: (row: T) => string | ReactNode | undefined;
  sortable?: boolean;
};

export type RowActionType<T> = {
  label?: string;
  enabled?: boolean;
  sx?: SxProps<Theme>;
  icon?: string;
  multi?: boolean;
  onClick?: (row: T) => void;
};

export type SearchableSelectPropsType<T> = {
  enabled?: boolean;
  fetchApi: (req: BasePaginatedRequestType) => Promise<Paginated<T>>;
  render: (elem: T) => string | undefined;
  onAdd: (elem: T) => Promise<any>;
};

export enum TableFilterType {
  TAB = 'TAB',
  SEARCH = 'SEARCH',
  COLUMN = 'COLUMN',
}

export type BaseFilterValueType = any | null | undefined;
export type FilterValueType = any[] | BaseFilterValueType;

export interface BaseTableFilterType {
  id: string;
  // label: string;
  type: TableFilterType;
  // manageValueAsArray?: boolean;
}

export type TabFilterElem = {
  label: string;
  value: any;
  color?: PaletteColorKey;
  count?: number;
};

export type TabTableFilterType = BaseTableFilterType & {
  type: TableFilterType.TAB;
  values: TabFilterElem[];
};

export type SearchTableFilterType = BaseTableFilterType & {
  type: TableFilterType.SEARCH;
  value?: string;
};

export type ColumnTableFilterType = BaseTableFilterType & {
  type: TableFilterType.COLUMN;
  values: string[];
};
