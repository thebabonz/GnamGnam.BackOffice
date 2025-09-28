import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { Theme, SxProps } from '@mui/material/styles';
import LoadingCmp from '../LoadingCmp';
import { Stack } from '@mui/material';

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
