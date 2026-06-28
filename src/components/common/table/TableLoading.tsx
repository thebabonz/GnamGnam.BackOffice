import {TableRow, TableCell }from 'src/design';

import LoadingCmp from '../LoadingCmp';

// ----------------------------------------------------------------------

type Props = {
  height?: number;
};

export default function TableLoading({ height = 0 }: Props) {
  return (
    <TableRow
      sx={{
        height: height * 5, // MEMO: Simula la grandezza di N colonne
      }}>
      <TableCell colSpan={12} align='center'>
        <LoadingCmp />
      </TableCell>
    </TableRow>
  );
}
