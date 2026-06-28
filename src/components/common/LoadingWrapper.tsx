import type { ReactNode } from 'react';

import { Stack } from 'src/design';

import LoadingCmp from './LoadingCmp';

type PropsType = {
  loading: boolean;
  children: ReactNode;
};

export default ({ loading, children }: PropsType) => {
  if (loading) {
    return (
      <Stack
        direction='row'
        justifyContent='center'
        alignItems='center'
        sx={{ width: 1, flexGrow: 1, height: '100%' }}>
        <LoadingCmp />
      </Stack>
    );
  }
  return children;
};
