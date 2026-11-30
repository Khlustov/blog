import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import { Fallback } from "./ui";
import ErrorPage from "./pages/ErrorPage";
import Home from "./pages/Home";
import Post from "./pages/Post";
import { homeLoader, notFound, postLoader } from "./helpers/loaders";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    hydrateFallbackElement: <Fallback />,
    children: [
      {
        // errorElement внутри Layout: шапка и подвал остаются на экране при ошибке
        errorElement: <ErrorPage />,
        children: [
          {
            index: true,
            element: <Home />,
            loader: homeLoader,
            // Смена ?category= не должна заново ходить в Contentful
            shouldRevalidate: ({
              currentUrl,
              nextUrl,
              defaultShouldRevalidate,
            }) =>
              currentUrl.pathname === nextUrl.pathname
                ? false
                : defaultShouldRevalidate,
          },
          { path: "posts/:slug", element: <Post />, loader: postLoader },
          { path: "*", loader: notFound },
        ],
      },
    ],
  },
]);
