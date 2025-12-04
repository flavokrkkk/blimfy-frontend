import { createBrowserRouter, Navigate } from "react-router-dom";
import ErrorPage from "./errorPage";
import RootPage from "./rootPage";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { lazy } from "react";
import { routesWithHoc } from "@/shared/libs/utils/routesWithHoc";
import { privatePage } from "@/entities/viewer/libs/hoc/privatePage";
import { publicPage } from "@/entities/viewer/libs/hoc/publicPage";
import AuthPage from "./authPage/ui/authPage";
import LoginPage from "./authPage/ui/loginPage";
import RegisterPage from "./authPage/ui/registerPage";
import { serverRedirectAction } from "@/features/server/actions/serverRedirectActions";
import InvitePage from "./invitePage/ui/invitePage";

const RootChannelPage = lazy(() => import("@pages/rootChannelPage"));
const ChannelPage = lazy(() => import("@pages/channelPage"));
const PersonalPage = lazy(() => import("@pages/personalPage"));
const FriendsPage = lazy(() => import("@pages/friendsPage"));

export const routes = createBrowserRouter([
  {
    path: ERouteNames.DEFAULT_ROUTE,
    element: <RootPage />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: ERouteNames.EMPTY_ROUTE,
        element: <div>Лендос приветствия</div>,
      },
      {
        path: ERouteNames.CHANNELS_ROUTE,
        element: <RootChannelPage />,
        children: [
          ...routesWithHoc(privatePage, [
            {
              path: ERouteNames.EMPTY_ROUTE,
              element: (
                <Navigate
                  to={`${ERouteNames.ME_ROUTE}/${ERouteNames.FRIEND_ROUTE}`}
                  replace
                />
              ),
            },
            {
              path: ERouteNames.ME_ROUTE,
              element: <PersonalPage />,
              children: [
                {
                  path: ERouteNames.EMPTY_ROUTE,
                  element: <Navigate to={ERouteNames.FRIEND_ROUTE} replace />,
                },
                {
                  path: ERouteNames.STORE_ROUTE,
                  element: <div>Store</div>,
                },
                {
                  path: ERouteNames.FRIEND_ROUTE,
                  element: <FriendsPage />,
                },
                {
                  path: ERouteNames.CONVERSATION_REQUEST_ROUTE,
                  element: <div>All Conversation request</div>,
                },
                {
                  path: ERouteNames.SHOP_ROUTE,
                  element: <div>Shop</div>,
                },
                {
                  path: ERouteNames.CONVERSATION,
                  element: <div>Conversation</div>,
                },
              ],
            },
            {
              path: ERouteNames.SERVER_REDIRECT_ROUTE,
              loader: serverRedirectAction,
              element: <ChannelPage />,
            },
            {
              path: ERouteNames.INVITE_ROUTE,
              loader: ({ params }) => ({
                inviteId: params.inviteId,
                serverId: params.serverId,
              }),
              element: <InvitePage />,
            },
          ]),
        ],
      },
      {
        path: ERouteNames.AUTH_ROUTE,
        element: <AuthPage />,
        errorElement: <ErrorPage />,
        children: [
          ...routesWithHoc(publicPage, [
            {
              path: ERouteNames.EMPTY_ROUTE,
              element: <Navigate to={ERouteNames.LOGIN_ROUTE} replace />,
            },
            {
              path: ERouteNames.LOGIN_ROUTE,
              element: <LoginPage />,
            },
            {
              path: ERouteNames.REGISTER_ROUTE,
              element: <RegisterPage />,
            },
          ]),
        ],
      },
    ],
  },
]);
