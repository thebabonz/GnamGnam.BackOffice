import type { ReactNode} from 'react';

import React, { useMemo } from 'react';
import { Navigate } from 'react-router-dom';

import { useAuthStore } from 'src/store/authStore';

export type PropsType = {
  children: ReactNode;
  permissions?: string | string[];
  defaultRedirect?: () => string;
};
export default ({ children, permissions, defaultRedirect }: PropsType) => {
  const { isPermitted, logout } = useAuthStore();

  const permitted = useMemo(() => {
    if (permissions == null) {
      return true;
    }
    return isPermitted(permissions);
  }, [permissions]);

  if (!permitted) {
    const redirectUrl = defaultRedirect?.();
    if (redirectUrl != null) {
      console.warn(`Unauth permission -> redirected to ${redirectUrl}`);
      return (
        <Navigate
          to={redirectUrl}
        />
      );
    } else {
      console.warn('Unauth permission -> redirected to unauth');
      // TODO: gestire unauthorized url come function o const e non come '/u'
      return <Navigate to="/u" />;
    }
  }

  return <>{children}</>;
};
