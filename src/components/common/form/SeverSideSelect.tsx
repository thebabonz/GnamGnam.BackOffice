import { Autocomplete, CircularProgress, TextField } from '@mui/material';
import api from 'api';
import { BasePaginatedRequestType } from 'api/common';
import { RenderHelpersPropsType } from 'components/common/form/Form';
import LoadingWrapper from 'components/common/LoadingWrapper';
import { useField } from 'formik';
import { LangDictionaryEnum, useTranslate } from 'locales';
import { useEffect, useMemo, useState } from 'react';
import { Paginated } from 'types/common';
import { getNestedProperty } from 'utilities/funcUtils';

type Props<T> = {
  idKey?: string;
  name: string;
  label?: string;
  multiple?: boolean;
  helpers: RenderHelpersPropsType<any>;
  fetchApi: (pq: BasePaginatedRequestType) => Promise<Paginated<T>>;
  getOptionLabel: (value: T, id: string) => string;
  disabled?: boolean;
};

export default function ServerSideSelect<T>({
  idKey = 'id',
  name,
  label,
  helpers,
  multiple,
  fetchApi,
  getOptionLabel,
  disabled = false,
}: Props<T>) {
  const { t } = useTranslate();

  const [optsLoading, setOptsLoading] = useState(true);
  const [data, setData] = useState<T[]>([]);

  useEffect(() => {
    if (!disabled) {
      setOptsLoading(true);
      fetchApi({ getAll: true })
        .then((res) => setData(res.content))
        .finally(() => setOptsLoading(false));
    } else {
      // MEMO: Metto un elemento fittizio per visualizzarlo.
      const currVal = getNestedProperty(helpers?.values ?? {}, name);
      if (currVal != null) {
        setData([currVal]);
      }
      setOptsLoading(false);
    }
  }, [fetchApi, disabled]);
  const [searchParamTxt, setSearchParamTxt] = useState('');

  const getObjectVal = (v: T) => v;
  const getObjectKey = (v: T) => (v != null ? (v as any)[idKey] : null);

  const getCurrentSelectedValue = () => {
    const values: any = helpers?.values ?? {};

    const currVal = getNestedProperty(values, name);
    if (currVal != null) {
      let v = currVal;
      if (!Array.isArray(v)) {
        v = [currVal];
      }
      // const elem = data.filter(
      //   (o) => (o as any)[idKey] != null && v!.find((p: any) => getObjectKey(p) == getObjectKey(o)),
      // );
      // // if (!multiple) {
      // //   return elem.length > 0 ? elem[0] : undefined;
      // // }
      // console.log('selectedData', elem, data, v);
      return v as T[];
    }

    return [];
  };

  const selectedData = useMemo(() => {
    return getCurrentSelectedValue();
  }, [data, (helpers.values as any)?.[name]]);

  if (disabled) {
    return (
      <TextField
        fullWidth
        value={selectedData.map((o) => getOptionLabel(o, getObjectKey(o))).join(',')}
        disabled={true}
        label={label != null ? t(label) : undefined}
        placeholder={t(LangDictionaryEnum.SEARCH_SELECT_PLACEHOLDER)}
      />
    );
  }

  // console.log('value', getNestedProperty(helpers.values, name), name, helpers.values);
  return (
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
        let selValue = v;
        if (v != null) {
          if (Array.isArray(v)) {
            selValue = v.filter((o) => getObjectVal(o) != null);
          } else {
            selValue = getObjectVal(v);
          }
        }
        console.log('onChange', name, selValue);
        helpers.setFieldValue(name, selValue);
      }}
      isOptionEqualToValue={(option, value) => {
        // console.log(
        //   'isOptionEqualToValue',
        //   option,
        //   value,
        //   getObjectKey(option),
        //   getObjectKey(value),
        //   getObjectKey(option) === getObjectKey(value),
        // );
        return getObjectKey(option) === getObjectKey(value);
      }}
      getOptionLabel={(o) => getOptionLabel(o, getObjectKey(o))}
      options={disabled ? selectedData : data}
      // disabled={disabled}
      loading={optsLoading}
      multiple={multiple}
      // readOnly={disabled}
      value={(selectedData != undefined && !multiple ? selectedData[0] : selectedData) ?? null}
      renderInput={(params) => (
        <TextField
          {...params}
          fullWidth
          value={searchParamTxt}
          // disabled={disabled}
          onChange={(e) => setSearchParamTxt(e.target.value)}
          label={label != null ? t(label) : undefined}
          placeholder={t(LangDictionaryEnum.SEARCH_SELECT_PLACEHOLDER)}
          InputProps={{
            ...params?.InputProps,
            endAdornment: (
              <>
                {optsLoading ? <CircularProgress color='inherit' size={20} /> : null}
                {params?.InputProps?.endAdornment}
              </>
            ),
          }}
        />
      )}
    />
  );
}
