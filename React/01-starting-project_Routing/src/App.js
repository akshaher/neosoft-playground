import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import RootLayout from "./Pages/RootLayout";
import Error from "./Pages/Error";
import ProductDetailsPage from "./Pages/ProductDetailsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <Error/>,
    children: [
      { path: "/", element: <Home /> },
      { path: "/products", element: <Products /> },
      {path: "/products/:productId", element: <ProductDetailsPage/>}
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
