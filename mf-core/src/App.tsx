import React, { Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppLayout, LoadingSpinner, TooltipProvider, Toaster } from "@fintech/ui-core";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import { HomePage } from "./pages/HomePage";
import NotFound from "./pages/NotFound";

// Carga dinámica de cada Remote vía Module Federation
const ProviderApp = React.lazy(() =>
  import("mfProveedor/ProviderApp").then((m) => ({ default: m.ProviderApp }))
);
const FactorApp = React.lazy(() =>
  import("mfFactor/FactorApp").then((m) => ({ default: m.FactorApp }))
);
const PayerApp = React.lazy(() =>
  import("mfPagador/PayerApp").then((m) => ({ default: m.PayerApp }))
);

const queryClient = new QueryClient({
  defaultOptions: { mutations: { retry: 1 } },
});

// Escucha CustomEvents de navegación emitidos por cualquier MFE
function GlobalEventBridge() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleNavigate = (e: Event) => {
      const { path } = (e as CustomEvent<{ path: string }>).detail;
      navigate(path);
    };
    window.addEventListener("fintech:navigate", handleNavigate);
    return () => window.removeEventListener("fintech:navigate", handleNavigate);
  }, [navigate]);

  return null;
}

function ShellRoutes() {
  const { token } = useAuth();

  return (
    <>
      <GlobalEventBridge />
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/proveedor/*"
            element={
              <Suspense fallback={<LoadingSpinner size="lg" label="Cargando Proveedor..." />}>
                <ProviderApp token={token} />
              </Suspense>
            }
          />

          <Route
            path="/factor/*"
            element={
              <Suspense fallback={<LoadingSpinner size="lg" label="Cargando Factor..." />}>
                <FactorApp token={token} />
              </Suspense>
            }
          />

          <Route
            path="/pagador/*"
            element={
              <Suspense fallback={<LoadingSpinner size="lg" label="Cargando Pagador..." />}>
                <PayerApp token={token} />
              </Suspense>
            }
          />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster position="top-center" richColors />
        <BrowserRouter>
          <ShellRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
