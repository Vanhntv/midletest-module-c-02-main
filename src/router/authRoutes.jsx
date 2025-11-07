import LayoutAuth from "../components/layouts/LayoutAuth";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";

const authRoutes = [
  {
    path: "auth",
    Component: LayoutAuth,
    children: [
      { path: "login", Component: LoginPage },
      { path: "register", Component: RegisterPage },
    ],
  },
];

export default authRoutes;
