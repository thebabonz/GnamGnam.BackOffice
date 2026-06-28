import type { Theme, SxProps } from 'src/design';
import type { TablePaginationProps } from 'src/design';

import { t } from 'i18next';

import { Box } from 'src/design';
import { Switch } from 'src/design';
import { Stack, Typography } from 'src/design';
import { TablePagination } from 'src/design';
import { FormControlLabel } from 'src/design';

import { LangDictionaryEnum } from 'src/locales';

// ----------------------------------------------------------------------

type Props = {
  noPagination?: boolean;
  showDenseToggle?: boolean;
  dense?: boolean;
  onChangeDense?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  sx?: SxProps<Theme>;
};

export default function TablePaginationCustom({
  noPagination = false,
  showDenseToggle = false,
  dense,
  onChangeDense,
  rowsPerPageOptions = [5, 10, 25],
  sx,
  page,
  count,
  rowsPerPage,
  ...other
}: Props & TablePaginationProps) {
  return (
    <Box sx={{ position: 'relative', ...sx }}>
      {!noPagination ? (
        <TablePagination
          rowsPerPageOptions={rowsPerPageOptions}
          component="div"
          page={page}
          rowsPerPage={rowsPerPage}
          count={count}
          {...other}
          labelRowsPerPage={t(LangDictionaryEnum.TABLE_ROWS_PER_PAGE)}
          labelDisplayedRows={(p) =>
            p.from + '-' + p.to + ' ' + t(LangDictionaryEnum.TABLE_DISPLAYED_ROWS) + ' ' + p.count
          }
          sx={{
            borderTopColor: 'transparent',
          }}
        />
      ) : (
        <Stack direction="row" justifyContent="flex-end">
          <Typography variant="body2" sx={{ mr: 4, my: 2 }}>
            {count +
              ' ' +
              t(
                count > 1 ? LangDictionaryEnum.TABLE_ROWS_LABEL : LangDictionaryEnum.TABLE_ROW_LABEL
              )}
          </Typography>
        </Stack>
      )}

      {showDenseToggle && onChangeDense && (
        <FormControlLabel
          label="Dense"
          control={<Switch checked={dense} onChange={onChangeDense} />}
          sx={{
            pl: 2,
            py: 1.5,
            top: 0,
            position: {
              sm: 'absolute',
            },
          }}
        />
      )}
    </Box>
  );
}
