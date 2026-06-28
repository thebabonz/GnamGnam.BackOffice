import type { RouteObject } from 'react-router-dom';

import React from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';

import LandingPage from 'src/pages/LandingPage';
import UnauthLayout from 'src/layout/UnauthLayout';
import DashboardLayout from 'src/layout/DashboardLayout';
import BoUsersPage from 'src/pages/app/boUsers/BoUsersPage';
import AppUsersPage from 'src/pages/app/appUsers/AppUsersPage';
import DatabasePage from 'src/pages/app/devTools/DatabasePage';
import AddBoUserPage from 'src/pages/app/boUsers/AddBoUserPage';
import ResetPasswordPage from 'src/pages/auth/ResetPasswordPage';
import EditBoUserPage from 'src/pages/app/boUsers/EditBoUserPage';
import ForgotPasswordPage from 'src/pages/auth/ForgotPasswordPage';
import AddAppUserPage from 'src/pages/app/appUsers/AddAppUserPage';
import EditAppUserPage from 'src/pages/app/appUsers/EditAppUserPage';
import ChangeTemporaryPasswordPage from 'src/pages/auth/ChangeTemporaryPasswordPage';

import AuthPermissionWrapper from 'src/components/auth/AuthPermissionWrapper';

import urlUtils from '../utilities/urlUtils';
import HomePage from '../pages/app/HomePage';
import LoginPage from '../pages/auth/LoginPage';
import NotFoundPage from '../pages/NotFoundPage';
import AuthWrapper from '../components/auth/AuthWrapper';
import UnauthWrapper from '../components/auth/UnauthWrapper';
import RecipeExtractTaskTablePage from 'src/pages/app/recipeExtrackTasks/RecipeExtractTaskTablePage';
import RecipeTablePage from 'src/pages/app/recipes/RecipeTablePage';

/* import { Role } from "../shared";
 */

export type RouteType = {
  path: string;
  name: (() => string) | null;
  element: React.JSX.Element;
  permissions?: string | string[];
  children?: RouteType[];
};

const authRoutes: RouteType[] = [
  {
    path: urlUtils.app.main(),
    name: null,
    element: <DashboardLayout />,
    children: [
      {
        path: urlUtils.app.main(),
        name: null,
        element: <HomePage />,
      },
      {
        path: urlUtils.app.appUsers.table(),
        name: () => 'Utenti app',
        element: <AppUsersPage />,
      },
      {
        path: urlUtils.app.appUsers.edit(),
        name: () => 'Modifica',
        element: <EditAppUserPage />,
      },
      {
        path: urlUtils.app.appUsers.add(),
        name: () => 'Nuovo',
        element: <AddAppUserPage />,
      },
      {
        path: urlUtils.app.recipes.table(),
        name: () => 'Ricette',
        element: <RecipeTablePage />,
      },
      {
        path: urlUtils.app.recipesExtractionTasks.table(),
        name: () => 'Estrazione ricette',
        element: <RecipeExtractTaskTablePage />,
      },
      {
        path: urlUtils.app.boUsers.table(),
        name: () => 'Utenti BO',
        element: <BoUsersPage />,
      },
      {
        path: urlUtils.app.boUsers.edit(),
        name: () => 'Modifica',
        element: <EditBoUserPage />,
      },
      {
        path: urlUtils.app.boUsers.add(),
        name: () => 'Nuovo',
        element: <AddBoUserPage />,
      },
      {
        path: urlUtils.app.devTools.db(),
        name: () => 'Database',
        element: <DatabasePage />,
      },
    ],
  },
];

const unauthRoutes: RouteType[] = [
  {
    path: urlUtils.auth.base(),
    name: null,
    element: <UnauthLayout />,
    children: [
      {
        path: urlUtils.auth.login(),
        name: null,
        element: <LoginPage />,
      },
      {
        path: urlUtils.auth.forgotPsw(),
        name: null,
        element: <ForgotPasswordPage />,
      },
      {
        path: urlUtils.auth.resetPsw(),
        name: null,
        element: <ResetPasswordPage />,
      },
    ],
  },
];

const publicRoutes: RouteType[] = [
  {
    path: urlUtils.landing(),
    name: null,
    element: <LandingPage />,
  },
  {
    // MEMO: Necessita comunque l'autenticazione ma fa il controllo interno
    path: urlUtils.auth.changeTemporaryPsw(),
    name: null,
    element: <UnauthLayout />,
    children: [
      {
        // MEMO: Necessita comunque l'autenticazione ma fa il controllo interno
        path: urlUtils.auth.changeTemporaryPsw(),
        name: null,
        element: <ChangeTemporaryPasswordPage />,
      },
    ],
  },
];

export const allRoutes: RouteType[] = [...authRoutes, ...unauthRoutes, ...publicRoutes];

const getRelativeUrl = (absoluteUrl: string, parentUrl: string): string =>
  // return absoluteUrl.replace(parentUrl, '');
  absoluteUrl;
const manageRouteChildren = (rArray: RouteType[] | undefined): RouteObject[] | undefined =>
  rArray?.map((r) => ({
    path: r.path,
    element: <AuthPermissionWrapper permissions={r.permissions}>{r.element}</AuthPermissionWrapper>,
    children: manageRouteChildren(r.children?.map((c) => ({ ...c, path: getRelativeUrl(c.path, r.path) }))),
  })) ?? undefined;

export default () => {
  const router = createBrowserRouter([
    ...publicRoutes.map((r) => ({
      path: r.path,
      element: r.element,
      children: manageRouteChildren(r.children),
    })),
    ...authRoutes.map((r) => ({
      path: r.path,
      element: <AuthWrapper>{r.element}</AuthWrapper>,
      children: manageRouteChildren(r.children),
    })),
    ...unauthRoutes.map((r) => ({
      path: r.path,
      element: <UnauthWrapper>{r.element}</UnauthWrapper>,
      children: manageRouteChildren(r.children),
    })),
    {
      path: '*',
      element: <UnauthLayout />,
      children: [
        {
          path: '*',
          element: <NotFoundPage />,
        },
      ],
    },
  ]);
  // const router = createBrowserRouter(
  //   createRoutesFromElements(
  //     <>
  //       <Route path={urlUtils.testPage()} element={<TestPage />} />
  //
  //       <Route index path='/' element={<LandingPage />} />
  //       <Route index path='/app/s' element={<SelectSegnalazionePage />} />
  //       {/* {authRoutes.map((r) => (
  //         <Route key={r.path} path={r.path} element={<AuthWrapper>{r.element}</AuthWrapper>}></Route>
  //       ))}
  //       {authSegnalazioniRoutes.map((r) => (
  //         <Route
  //           key={r.path}
  //           path={r.path}
  //           element={<AuthSegnalazioneWrapper>{r.element}</AuthSegnalazioneWrapper>}
  //         ></Route>
  //       ))}
  //       {authSegnalazioniAbiRoutes.map((r) => (
  //         <Route
  //           key={r.path}
  //           path={r.path}
  //           element={
  //             <AuthSegnalazioneAndAbiWrapper>
  //               <AuthPermissions permission={r.permission == null || hasPermission(r.permission)}>
  //               {r.element}
  //               </AuthPermissions>
  //             </AuthSegnalazioneAndAbiWrapper>
  //           }
  //         ></Route>
  //       ))} */}
  //       <Route path={urlUtils.unauthorized()} element={<UnauthorizedPage />} />
  //       <Route path='*' element={<NotFoundPage />} />
  //     </>,
  //   ),
  // );

  return <RouterProvider router={router} />;
};
