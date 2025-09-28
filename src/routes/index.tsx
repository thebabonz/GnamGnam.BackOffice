import AuthPermissionWrapper from "components/auth/AuthPermissionWrapper";
import DashboardLayout from "layout/DashboardLayout";
import UnauthLayout from "layout/UnauthLayout";
import AddAppUserPage from "pages/app/appUsers/AddAppUserPage";
import AppUsersPage from "pages/app/appUsers/AppUsersPage";
import EditAppUserPage from "pages/app/appUsers/EditAppUserPage";
import AddBoUserPage from "pages/app/boUsers/AddBoUserPage";
import BoUsersPage from "pages/app/boUsers/BoUsersPage";
import EditBoUserPage from "pages/app/boUsers/EditBoUserPage";
import RecipeExtractTaskTablePage from "pages/app/recipeExtrackTasks/RecipeExtractTaskTablePage";
import AddReportTemplatePage from "pages/app/reportTemplates/AddReportTemplatePage";
import EditReportTemplatePage from "pages/app/reportTemplates/EditReportTemplatePage";
import ReportTemplatesPage from "pages/app/reportTemplates/ReportTemplatesPage";
import ChangeTemporaryPasswordPage from "pages/auth/ChangeTemporaryPasswordPage";
import ForgotPasswordPage from "pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "pages/auth/ResetPasswordPage";
import LandingPage from "pages/LandingPage";
import React from "react";
import {
  createBrowserRouter,
  RouteObject,
  RouterProvider,
} from "react-router-dom";
import AuthWrapper from "../components/auth/AuthWrapper";
import UnauthWrapper from "../components/auth/UnauthWrapper";
import HomePage from "../pages/app/HomePage";
import LoginPage from "../pages/auth/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";
import urlUtils from "../utilities/urlUtils";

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
        name: null,
        element: <AppUsersPage />,
      },
      {
        path: urlUtils.app.appUsers.edit(),
        name: null,
        element: <EditAppUserPage />,
      },
      {
        path: urlUtils.app.appUsers.add(),
        name: null,
        element: <AddAppUserPage />,
      },
      {
        path: urlUtils.app.boUsers.table(),
        name: null,
        element: <BoUsersPage />,
      },
      {
        path: urlUtils.app.boUsers.edit(),
        name: null,
        element: <EditBoUserPage />,
      },
      {
        path: urlUtils.app.boUsers.add(),
        name: null,
        element: <AddBoUserPage />,
      },
      {
        path: urlUtils.app.recipeExtrackTasks.table(),
        name: null,
        element: <RecipeExtractTaskTablePage />,
      },
      {
        path: urlUtils.app.templates.table(),
        name: null,
        element: <ReportTemplatesPage />,
      },
      {
        path: urlUtils.app.templates.add(),
        name: null,
        element: <AddReportTemplatePage />,
      },
      {
        path: urlUtils.app.templates.edit(),
        name: null,
        element: <EditReportTemplatePage />,
      },
      // {
      //   path: urlUtils.app.devTools.db(),
      //   name: null,
      //   element: <DatabasePage />,
      // },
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

export const allRoutes: RouteType[] = [
  ...authRoutes,
  ...unauthRoutes,
  ...publicRoutes,
];

const getRelativeUrl = (absoluteUrl: string, parentUrl: string): string => {
  // return absoluteUrl.replace(parentUrl, '');
  return absoluteUrl;
};

const manageRouteChildren = (
  rArray: RouteType[] | undefined
): RouteObject[] | undefined =>
  rArray?.map((r) => {
    return {
      path: r.path,
      element: (
        <AuthPermissionWrapper permissions={r.permissions}>
          {r.element}
        </AuthPermissionWrapper>
      ),
      children: manageRouteChildren(
        r.children?.map((c) => ({ ...c, path: getRelativeUrl(c.path, r.path) }))
      ),
    };
  }) ?? undefined;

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
      path: "*",
      element: <UnauthLayout />,
      children: [
        {
          path: "*",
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
