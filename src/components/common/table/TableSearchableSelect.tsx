import type { SearchableSelectPropsType } from './types';

import { useMemo, useState, useEffect, useCallback } from 'react';

import { useTranslate, LangDictionaryEnum } from 'src/locales';
import { debounce, TableRow, TableCell, TextField, Autocomplete, CircularProgress } from 'src/design';

import { DEBOUNCE_MS_VALUE } from 'src/types/common';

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
            if (v != null) {
              onAdd(v);
            }

            // helpers.setFieldValue(
            //   'enabledIds',
            //   v.map((o) => o.id!),
            // );
          }}
          isOptionEqualToValue={(option, value) => (option as any)[rowIdKey] === (value as any)[rowIdKey]}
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
                    {loading ? <CircularProgress color="inherit" size={20} /> : null}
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
