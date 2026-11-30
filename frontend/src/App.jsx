  import { useEffect } from "react";
  import { Routes, Route, useLocation } from "react-router-dom";
  import Layout from "./components/Layout.jsx";
  import PageHero from "./components/PageHero.jsx";
  import Home from "./pages/Home.jsx";
  import MenuPage from "./pages/Menu.jsx";
  import About from "./pages/About.jsx";
  import Outlets from "./pages/Outlets.jsx";
  import Contact from "./pages/Contact.jsx";
  import Admin from "./pages/Admin.jsx";
  import Login from "./pages/Login.jsx";
  import Register from "./pages/Register.jsx";
  import ProtectedRoute from "./components/ProtectedRoute.jsx";
  import { AuthProvider } from "./context/AuthContext.jsx";

  export default function App() {
    const { pathname } = useLocation();
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);
    return (
      <AuthProvider>
        <Routes>
            <Route
              path="/"
              element={
                <Layout>
                  <Home />
                </Layout>
              }
            />
            <Route
              path="/menu"
              element={
                <Layout>
                  <MenuPage />
                </Layout>
              }
            />
            <Route
              path="/about"
              element={
                <Layout>
                  <About />
                </Layout>
              }
            />
            <Route
              path="/outlets"
              element={
                <Layout>
                  <Outlets />
                </Layout>
              }
            />
            <Route
              path="/contact"
              element={
                <Layout>
                  <Contact />
                </Layout>
              }
            />
            <Route
              path="/login"
              element={
                <Layout>
                  <Login />
                </Layout>
              }
            />

            <Route
              path="/register"
              element={
                <Layout>
                  <Register />
                </Layout>
              }
            />
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRole="admin">
                  <Admin />
                </ProtectedRoute>
              }
            />
            <Route
              path="*"
              element={
                <Layout>
                  <PageHero
                    tag="404"
                    title="Page not found"
                    desc="This page is not part of the preview yet."
                  />
                </Layout>
              }
            />
          </Routes>
      </AuthProvider>
    );
  }
