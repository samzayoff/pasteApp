import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { ViewPaste } from "./pages/ViewPaste";

/* =========================
   Protected Route
========================= */
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // Prevent flicker while checking auth
  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

/* =========================
   Public Route
========================= */
function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
}

/* =========================
   App Component
========================= */
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="bg-background text-gray-200 font-sans selection:bg-blue-500/30 selection:text-white min-h-screen">
          {/* Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              className:
                "!bg-[#1e2332] !text-white !border !border-border shadow-xl",
              style: {
                borderRadius: "12px",
                padding: "16px",
                color: "#fff",
                background: "#1e2332",
                border: "1px solid #2a2f42",
              },
            }}
          />

          <Routes>
            {/* Public */}
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />

            {/* Protected Layout */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              {/* Nested Protected Pages */}
              <Route index element={<Home />} />

              <Route
                path="paste/:id"
                element={
                  <ProtectedRoute>
                    <ViewPaste />
                  </ProtectedRoute>
                }
              />
            </Route>

            {/* Catch All */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
