import { lazy, Suspense } from "react";
import Header from "./components/Header";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
const Chat = lazy(() => import("./pages/Chat"));
import NotFound from "./pages/NotFound";
import { useAuth } from "./context/useAuth";
import { Box, Typography } from "@mui/material";

const LoadingScreen = () => (
  <Box
    sx={{
      minHeight: "calc(100vh - 90px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      px: 2,
    }}
  >
    <Typography color="white">Checking authentication...</Typography>
  </Box>
);

const PrivateRoute = ({ children }: { children: JSX.Element }) => {
  const auth = useAuth();

  if (auth?.isAuthLoading) {
    return <LoadingScreen />;
  }

  if (!auth?.isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  const auth = useAuth();

  if (auth?.isAuthLoading) {
    return <LoadingScreen />;
  }

  return (
    <main>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/chat"
          element={
            <PrivateRoute>
              <Suspense fallback={<LoadingScreen />}>
                <Chat />
              </Suspense>
            </PrivateRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
}

export default App;
