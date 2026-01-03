import { createBrowserRouter, RouterProvider } from "react-router";
import AppLayout from "./AppLayout";
import BookPage from "./pages/Bookpage";
import IndexPage from "./pages/IndexPage";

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
