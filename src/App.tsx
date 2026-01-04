import { createBrowserRouter, RouterProvider } from "react-router";
import { lazy } from "react";
import AppLayout from "./AppLayout";

const IndexPage = lazy(() => import("./pages/IndexPage"));
const BookPage = lazy(() => import("./pages/Bookpage"));

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <IndexPage /> },
      { path: "/book/:book", element: <BookPage /> },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
