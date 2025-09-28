import { FormHelperText } from '@mui/material'

export interface Props {
  error: any // MEMO: oggetto usato da formik
}
/* export default ({ error }: Props) => {
  return (
    error && (
     <small className=' ps-075 validation-error-msg'>{error}</small>
    )
  );
}; */
export default ({ error }: Props) => {
  return (
    error && /* formik.touched[name] &&  */ <FormHelperText error={true}>{error}</FormHelperText>
  )
}
