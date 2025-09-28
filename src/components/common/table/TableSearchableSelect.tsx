import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Collapse from '@mui/material/Collapse';
import MenuItem from '@mui/material/MenuItem';
import {
  Autocomplete,
  CircularProgress,
  InputBase,
  TableRow as MuiTableRow,
  TableRow,
  TextField,
  debounce,
} from '@mui/material';
import Checkbox from '@mui/material/Checkbox';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';

import { ColumnDefType, RowActionType, SearchableSelectPropsType } from './types';
import Icon from '../Icon';
import CustomPopover, { usePopover } from '../custom-popover';
import { ConfirmDialog } from 'components/common/dialogs';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEBOUNCE_MS_VALUE } from 'types/common';
import api from 'api';
import { LangDictionaryEnum, useTranslate } from 'locales';

// ----------------------------------------------------------------------

type Props<T> = SearchableSelectPropsType<T> & {
  rowIdKey: string;
};

export default function TableSearchableSelect<T>({ rowIdKey, fetchApi, render, onAdd }: Props<T>) {
  const { t } = useTranslate(); 
  const [srcTxt, setSrcTxt] = useState<string>('');

  // const onKeyUp = () => {
  //
  // }

  const [openCB, setOpenCB] = useState(false);
  const [loading, setLoading] = useState(false);
  const [opts, setOpts] = useState<readonly T[]>([]);
  const onSrcTxtChange = useCallback((s: string) => {
    setSrcTxt(s);
  }, []);

  const onSearch = (src: string) => {
    setLoading(true);
    fetchApi({
      page: 0,
      pageSize: 10,
      search: src,
    })
      .then((res) => {
        setOpts(res.content);
      })
      .finally(() => setLoading(false));
  };

  const debouncedSearch = useMemo(() => {
    const d = debounce(onSearch, DEBOUNCE_MS_VALUE);
    return d;
  }, []);

  useEffect(() => {
    debouncedSearch(srcTxt);
  }, [srcTxt]);

  useEffect(() => {
    if (openCB) {
      setOpts([]);
    } else {
      setSrcTxt('');
      debouncedSearch('');
    }
  }, [open]);
  return (
    <TableRow
    /* sx={{
        ...(height && {
          height: height * emptyRows,
        }),
      }} */
    >
      <TableCell colSpan={9}>
        <Autocomplete
          // sx={{ width: 300 }}
          // open={openFirmwareCB}
          // onOpen={() => {
          //   setOpenFirmwareCB(true);
          // }}
          // onClose={() => {
          //   setOpenFirmwareCB(false);
          // }}
          onChange={(e, v, r) => {
            console.log('onChange', e, v, r);
            if (v != null) {
              onAdd(v);
            }

            // helpers.setFieldValue(
            //   'enabledIds',
            //   v.map((o) => o.id!),
            // );
          }}
          isOptionEqualToValue={(option, value) =>
            (option as any)[rowIdKey] === (value as any)[rowIdKey]
          }
          getOptionLabel={(option) => render(option) ?? ''}
          options={opts}
          loading={loading}
          multiple={false}
          // value={[]}
          renderInput={(params) => (
            <TextField
              {...params}
              fullWidth
              value={srcTxt}
              onChange={(e) => onSrcTxtChange(e.target.value)}
              placeholder={t(LangDictionaryEnum.TABLESEARCHABLESELECT_PLACEHOLDER)}
              InputProps={{
                ...params.InputProps,
                endAdornment: (
                  <>
                    {loading ? <CircularProgress color='inherit' size={20} /> : null}
                    {params.InputProps.endAdornment}
                  </>
                ),
              }}
            />
          )}
        />
      </TableCell>
    </TableRow>
  );
}
