import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';

import urlUtils from 'src/utilities/urlUtils';
import { useAuthStore } from 'src/store/authStore';

import Loading from 'src/components/common/LoadingCmp';

export default () => {
  const {isAuth} = useAuthStore();
  const [redirectUrl, setRedirectUrl] = useState<string>();
  useEffect(() => {
    // TODO: Vedere se aggiungere check token scaduto.
    if (isAuth) {
      console.warn(`isAuth TRUE -> redirected to ${urlUtils.app.main()}`);
      setRedirectUrl(urlUtils.app.main());
    } else {
      console.warn(`isAuth FALSE -> redirected to ${urlUtils.auth.login()}`);
      setRedirectUrl(urlUtils.auth.login());
    }
  }, []);

  if (redirectUrl == null) {
    return <Loading />;
  }

  return <Navigate to={redirectUrl} />;
};
