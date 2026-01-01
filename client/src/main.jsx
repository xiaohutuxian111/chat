import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ChatPage from "./routers/chatPage/ChatPage";
import HomePage from "./routers/homePage/HomePage";
import RootLayout from "./layouts/rootLayout/RootLayout";
import SignInPage from "./routers/signInPage/SignInPage";
import SignUpPage from "./routers/signUpPage/SignUpPage";
import DashboardLayout from "./layouts/dashboardLayout/DashboardLayout";
import DashboardPage from "./routers/dashboardPage/DashboardPage";

let router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/sign-in/*",
        element: <SignInPage />,
      },
      { path: "/sign-up/*", element: <SignUpPage /> },
      {
        element: <DashboardLayout />,
        children: [
          {
            path: "/dashboard",
            element: <DashboardPage />,
          },
          {
            path: "/dashboard/chats/:id",
            element: <ChatPage />,
          },
        ],
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
