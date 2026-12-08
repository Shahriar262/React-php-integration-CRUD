import { createBrowserRouter } from "react-router";
import App from "./App";
import ProductLists from "./pages/ProductLists";
import ProductsCreate from "./pages/ProductsCreate";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import ProductEdit from "./pages/ProductEdit";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <ProductLists />,
      },
      {
        path: "products/create",
        element: <ProductsCreate />,
      },
      {
        path: "products/:id",
        element: <ProductDetailsPage />,
      },
      { path: "products/:id/edit",
        element: <ProductEdit />,
      },
    ],
  },
]);

export default router;
