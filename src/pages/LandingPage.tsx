import Loading from 'components/common/LoadingCmp';
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from 'store/authStore';
import urlUtils from 'utilities/urlUtils';

export default () => {
  const isAuth = useAuthStore().isAuth;
  const [redirectUrl, setRedirectUrl] = useState<string>();
  useEffect(() => {
    // TODO: Vedere se aggiungere check token scaduto.
    if (isAuth) {
      setRedirectUrl(urlUtils.app.main());
    } else {
      setRedirectUrl(urlUtils.auth.login());
    }
  }, []);

  if (redirectUrl == null) {
    return <Loading />;
  }

  return <Navigate to={redirectUrl} />;
};
