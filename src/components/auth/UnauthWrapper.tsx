import type { ReactNode} from 'react';

import React from 'react';
import { Navigate } from 'react-router-dom';

import urlUtils from 'src/utilities/urlUtils';
import { useAuthStore } from 'src/store/authStore';

type PropsType = {
  children: ReactNode;
};
export default ({ children }: PropsType) => {
  const { isAuth } = useAuthStore();
  // const { settings, clearModal, getAppLabel } = useAppStore();
  // const {
  //   appInit,
  //   setContext,
  //   setAppInit,
  //   setNazioni,
  //   setInfoContents,
  //   setCloudServiceModelList,
  //   setCloudDeploymentModelList,
  //   setOrganoDecisionaleList,
  //   setSostituibilitaFornitoreList,
  //   setReinternalizzazioneList,
  //   setImpattoInterruzioneList,
  //   setMotivazioneFeiList,
  //   setEsitoValutazioneRischiList,
  //   setFunzioniEsternalizzate,
  //   setAttachmentParams,
  //   setCategorieFunzioniEsternalizzate,
  //   setAppLanguageList,
  // } = useAppStore();
  //
  // let location = useLocation();
  // useEffect(() => {
  //   const found = matchRoutes(allRoutes, location);
  //   if (found?.length != null && found?.length > 0 && found[0].route != null) {
  //     setContext((found[0].route as any).context);
  //   } else {
  //     setContext(null);
  //   }
  //
  //   // MEMO: Rimuovo la modale ad ogni cambio pagina
  //   clearModal();
  // }, [location]);
  //
  // useEffect(() => {
  //   // eslint-disable-next-line no-undef
  //   let link: any = window.document.querySelector("link[rel~='icon']");
  //   if (!link) {
  //     // eslint-disable-next-line no-undef
  //     link = window.document.createElement('link');
  //     link.rel = 'icon';
  //     // eslint-disable-next-line no-undef
  //     window.document.getElementsByTagName('head')[0].appendChild(link);
  //   }
  //   link.href = getPublicImageUrl('favicon.png');
  // }, [settings, user]);
  //
  // useEffect(() => {
  //   if (isAuth && appInit === AppInitStatusEnum.NONE) {
  //     initAppData();
  //   }
  // }, [isAuth]);

  // if (onLogoutRedirect) {
  //   return <OverlayLoading />;
  // }
  //
  if (isAuth) {
    return <Navigate to={urlUtils.app.main()} />;
  }
  //
  // if (appInit != AppInitStatusEnum.COMPLETED) {
  //   return <OverlayLoading />;
  // }

  // return (
  //   <Layout>
  //     <div className={clsx('auth-layout d-flex justify-content-center flex-column p-0 col-12')}>
  //       {children}
  //     </div>
  //   </Layout>
  // );

  return <>{children}</>;
};
